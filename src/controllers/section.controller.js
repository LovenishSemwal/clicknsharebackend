// const SectionModel = require("../models/section.model");

// exports.createSection = async(req,res)=>{
// try{

// const result = await SectionModel.createSection(req.body);

// res.json({
// message:"Section created",
// section_id:result.insertId
// });

// }catch(err){
// res.status(500).json({error:err.message});
// }
// };

// exports.getSectionsByClass = async(req,res)=>{
// try{

// const {class_id} = req.params;

// const rows = await SectionModel.getSectionsByClass(class_id);

// res.json(rows);

// }catch(err){
// res.status(500).json({error:err.message});
// }
// };

// exports.updateSection = async(req,res)=>{
// try{

// const {section_id} = req.params;

// await SectionModel.updateSection(section_id,req.body);

// res.json({message:"Section updated"});

// }catch(err){
// res.status(500).json({error:err.message});
// }
// };

// exports.deleteSection = async(req,res)=>{
// try{

// const {section_id} = req.params;

// await SectionModel.deleteSection(section_id);

// res.json({message:"Section deleted"});

// }catch(err){
// res.status(500).json({error:err.message});
// }
// };




const SectionModel = require("../models/section.model");

// CREATE SECTION
exports.createSection = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { class_id, section_name } = req.body;

    // 🔒 verify class belongs to this school
    const isValid = await SectionModel.verifyClassOwnership(class_id, school_id);

    if (!isValid) {
      return res.status(403).json({ message: "Invalid class for this school" });
    }

    const result = await SectionModel.createSection({
      class_id,
      section_name
    });

    res.json({
      message: "Section created",
      section_id: result.insertId
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SECTIONS BY CLASS
exports.getSectionsByClass = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { class_id } = req.params;

    const isValid = await SectionModel.verifyClassOwnership(class_id, school_id);

    if (!isValid) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const rows = await SectionModel.getSectionsByClass(class_id);

    res.json(rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE SECTION
exports.updateSection = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { section_id } = req.params;

    const isValid = await SectionModel.verifySectionOwnership(section_id, school_id);

    if (!isValid) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await SectionModel.updateSection(section_id, req.body);

    res.json({ message: "Section updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE SECTION
exports.deleteSection = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { section_id } = req.params;

    const isValid = await SectionModel.verifySectionOwnership(section_id, school_id);

    if (!isValid) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await SectionModel.deleteSection(section_id);

    res.json({ message: "Section deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};