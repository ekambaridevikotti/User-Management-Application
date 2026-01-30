
const bcrypt = require('bcrypt')
const { validationResult } = require('express-validator')
const userService = require('../services/userService')

exports.createUser = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

  const { name, email, password, age } = req.body

  const existing = await userService.findUserByEmail(email)
  if (existing.data) return res.status(409).json({ message: 'Email already exists' })

  const hashedPassword = await bcrypt.hash(password, 10)

  const { data, error } = await userService.createUser({
    name, email, password: hashedPassword, age
  })

  if (error) return res.status(500).json({ message: error.message })

  res.status(201).json({ message: 'User created successfully', user: data })
}

exports.getUsers = async (req, res) => {
  const { data, error } = await userService.getAllUsers()
  if (error) return res.status(500).json({ message: error.message })
  res.json(data)
}

exports.getUserById = async (req, res) => {
  const { id } = req.params
  const { data, error } = await userService.getUserById(id)

  if (!data) return res.status(404).json({ message: 'User not found' })
  if (error) return res.status(500).json({ message: error.message })

  res.json(data)
}

exports.updateUser = async (req, res) => {
  const { id } = req.params

  const { data, error } = await userService.updateUser(id, req.body)

  if (!data) return res.status(404).json({ message: 'User not found' })
  if (error) return res.status(500).json({ message: error.message })

  res.json({ message: 'User updated', user: data })
}

exports.deleteUser = async (req, res) => {
  const { id } = req.params

  const { error } = await userService.deleteUser(id)

  if (error) return res.status(500).json({ message: error.message })

  res.json({ message: 'User deleted successfully' })
}
