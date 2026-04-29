const { pool } = require('../config/db');

exports.getMyPhotos = async (req, res) => {
    try {
        const { student_id } = req.params;

        const [rows] = await pool.execute(`
            SELECT sa.archive_id, sa.media_path, sa.event_name, sa.media_type
            FROM media_face_index mfi
            JOIN school_archive sa ON sa.archive_id = mfi.archive_id
            WHERE mfi.student_id = ?
            ORDER BY sa.event_name
        `, [student_id]);

        // GROUP BY EVENT
        const grouped = {};

        rows.forEach(r => {
            if (!grouped[r.event_name]) {
                grouped[r.event_name] = [];
            }

            grouped[r.event_name].push({
                archive_id: r.archive_id,
                media_path: r.media_path,
                media_type: r.media_type,
                url: `http://localhost:5000/${r.media_path}`
            });
        });

        const result = Object.keys(grouped).map(event => ({
            event_name: event,
            media: grouped[event]
        }));

        res.json(result);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
