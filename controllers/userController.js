// Controller for GET /user
const getUser = (req, res) => {
  res.status(200).json({
    name: 'John Doe',
    role: 'Student'
  });
};

module.exports = { getUser };
