const fs = require("fs");
const SchoolArchiveModel = require("../models/schoolArchive.model");
const { mapFacesToStudents } = require('../services/faceMapping.service');

exports.createMedia = async (req, res) => {
  try {
    const { school_id, event_name } = req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Files required" });
    }

    for (const file of req.files) {
      const media_type = file.mimetype.startsWith("video")
        ? "video"
        : "image";

      const normalizedPath = file.path.replace(/\\/g, "/");

      const result = await SchoolArchiveModel.create({
        school_id,
        event_name,
        media_type,
        media_path: normalizedPath,
      });

      // 🔥 FACE AUTO MAPPING
      if (media_type === "image") {
        const archive_id = result.insertId;
        mapFacesToStudents(archive_id, normalizedPath);
      }

    }

    res.status(201).json({
      message: "All files uploaded successfully",
      total_files: req.files.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getEventsBySchool = async (req, res) => {
  try {
    const rows = await SchoolArchiveModel.getBySchool(req.params.school_id);

    const grouped = {};
    rows.forEach((r) => {
      if (!grouped[r.event_name]) grouped[r.event_name] = [];
      grouped[r.event_name].push({
        archive_id: r.archive_id,
        media_type: r.media_type,
        media_path: r.media_path,
      });
    });

    const result = Object.keys(grouped).map((event) => ({
      event_name: event,
      media: grouped[event],
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSingleMedia = async (req, res) => {
  const data = await SchoolArchiveModel.getById(req.params.archive_id);
  if (!data) return res.status(404).json({ message: "Not found" });
  res.json(data);
};

exports.updateEventName = async (req, res) => {
  await SchoolArchiveModel.updateEvent(
    req.params.archive_id,
    req.body.event_name
  );
  res.json({ message: "Event updated" });
};

exports.deleteMedia = async (req, res) => {
  const media = await SchoolArchiveModel.getById(req.params.archive_id);
  if (!media) return res.status(404).json({ message: "Not found" });

  if (fs.existsSync(media.media_path)) {
    fs.unlinkSync(media.media_path);
  }

  await SchoolArchiveModel.delete(req.params.archive_id);
  res.json({ message: "Deleted successfully" });
};


