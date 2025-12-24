// controllers/courseController.js
const Course = require('../models/Course');

exports.getAll = async (req, res, next) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, description, instructor, price, category, enrolledStudents } = req.body;
    const course = new Course({ title, description, instructor, price, category, enrolledStudents });
    const saved = await course.save();
    res.status(201).json(saved);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    // Get title from URL parameter
    const { title } = req.params;
    
    // Find course by title and update with request body
    const updated = await Course.findOneAndUpdate(
      { title: title },  // Find by title
      req.body,          // Update data
      { new: true, runValidators: true }  // Return updated document and run validators
    );
    
    if (!updated) return res.status(404).json({ error: 'Course not found' });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const removed = await Course.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Course not found' });
    res.json({ message: 'Course deleted' });
  } catch (err) { next(err); }
};