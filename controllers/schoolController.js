import db from '../config/db.js';
import validators from '../validators/schoolValidators.js';
import utils from '../utils/calculateDistance.js';

// Add a new school
const addSchool = async (req, res) => {
  try {
    // Validate input data
    const { error, value } = validators.addSchoolSchema.validate(req.body);
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      });
    }

    const { name, address, latitude, longitude } = value;

    // Check if school with same name and location already exists
    const [existingSchools] = await db.pool.execute(
      'SELECT id FROM schools WHERE name = ? AND latitude = ? AND longitude = ?',
      [name, latitude, longitude]
    );

    if (existingSchools.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'A school with the same name and location already exists'
      });
    }

    // Insert new school
    const [result] = await db.pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, latitude, longitude]
    );

    // Fetch the newly created school
    const [newSchool] = await db.pool.execute(
      'SELECT * FROM schools WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'School added successfully',
      data: {
        id: newSchool[0].id,
        name: newSchool[0].name,
        address: newSchool[0].address,
        latitude: newSchool[0].latitude,
        longitude: newSchool[0].longitude,
        created_at: newSchool[0].created_at
      }
    });

  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// List schools sorted by proximity to user location
const listSchools = async (req, res) => {
  try {
    // Validate query parameters
    const { error, value } = validators.listSchoolsSchema.validate(req.query);
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      });
    }

    const { latitude: userLat, longitude: userLng } = value;

    // Fetch all schools from database
    const [schools] = await db.pool.execute(
      'SELECT id, name, address, latitude, longitude, created_at FROM schools ORDER BY created_at DESC'
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No schools found',
        data: []
      });
    }

    // Calculate distance for each school and sort by proximity
    const schoolsWithDistance = schools.map(school => {
      const distance = utils.calculateDistance(
        parseFloat(userLat),
        parseFloat(userLng),
        parseFloat(school.latitude),
        parseFloat(school.longitude)
      );

      return {
        id: school.id,
        name: school.name,
        address: school.address,
        latitude: school.latitude,
        longitude: school.longitude,
        distance_km: distance,
        created_at: school.created_at
      };
    });

    // Sort by distance (closest first)
    schoolsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

    res.status(200).json({
      success: true,
      message: `Found ${schoolsWithDistance.length} schools sorted by proximity`,
      data: schoolsWithDistance,
      user_location: {
        latitude: parseFloat(userLat),
        longitude: parseFloat(userLng)
      }
    });

  } catch (error) {
    console.error('Error listing schools:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export default {
  addSchool,
  listSchools
};