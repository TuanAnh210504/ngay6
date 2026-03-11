var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');

// GET all
router.get('/', async function (req, res, next) {
    try {
        let result = await roleModel.find({ isDeleted: false });
        res.send(result);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

// GET by id
router.get('/:id', async function (req, res, next) {
    try {
        let id = req.params.id;
        let result = await roleModel.find({ _id: id, isDeleted: false });
        if (result.length > 0) res.send(result[0]);
        else res.status(404).send("ID NOT FOUND");
    } catch (error) {
        res.status(404).send(error.message);
    }
});

// GET users by role
router.get('/:id/users', async function (req, res, next) {
    try {
        let id = req.params.id;
        let users = await userModel.find({ role: id, isDeleted: false }).populate('role', 'name');
        res.send(users);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

// POST
router.post('/', async function (req, res, next) {
    try {
        let newRole = new roleModel({
            name: req.body.name,
            description: req.body.description
        });
        await newRole.save();
        res.send(newRole);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// PUT
router.put('/:id', async function (req, res, next) {
    try {
        let id = req.params.id;
        let result = await roleModel.findByIdAndUpdate(id, req.body, { new: true });
        res.send(result);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

// DELETE
router.delete('/:id', async function (req, res, next) {
    try {
        let id = req.params.id;
        let result = await roleModel.findById(id);
        result.isDeleted = true;
        await result.save();
        res.send(result);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

module.exports = router;
