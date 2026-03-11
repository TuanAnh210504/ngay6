var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');

// GET all
router.get('/', async function (req, res, next) {
  try {
    let queries = req.query;
    let usernameQ = queries.username ? queries.username.toLowerCase() : '';

    let data = await userModel.find({
      isDeleted: false,
      username: new RegExp(usernameQ, 'i')
    }).populate({
      path: 'role',
      select: 'name'
    });
    res.send(data);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

// GET by id
router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.find({ _id: id, isDeleted: false });
    if (result.length > 0) res.send(result[0]);
    else res.status(404).send("ID NOT FOUND");
  } catch (error) {
    res.status(404).send(error.message);
  }
});

// POST enable
router.post('/enable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOneAndUpdate(
      { email: email, username: username, isDeleted: false },
      { status: true },
      { new: true }
    );
    if (user) res.send(user);
    else res.status(404).send("User not found or credentials incorrect");
  } catch (error) {
    res.status(400).send(error.message);
  }
});

// POST disable
router.post('/disable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOneAndUpdate(
      { email: email, username: username, isDeleted: false },
      { status: false },
      { new: true }
    );
    if (user) res.send(user);
    else res.status(404).send("User not found or credentials incorrect");
  } catch (error) {
    res.status(400).send(error.message);
  }
});

// POST create
router.post('/', async function (req, res, next) {
  try {
    let newUser = new userModel({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      status: req.body.status,
      role: req.body.role,
      loginCount: req.body.loginCount
    });
    await newUser.save();
    res.send(newUser);
  } catch (error) {
    res.status(400).send(error.message);
  }
});

// PUT update
router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findByIdAndUpdate(id, req.body, { new: true });
    res.send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

// DELETE soft
router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findById(id);
    result.isDeleted = true;
    await result.save();
    res.send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

module.exports = router;
