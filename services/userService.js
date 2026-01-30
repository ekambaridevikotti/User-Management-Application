
const supabase = require('../config/supabaseClient')

exports.findUserByEmail = async (email) => {
  return await supabase.from('users').select('*').eq('email', email).single()
}

exports.createUser = async (data) => {
  return await supabase.from('users').insert([data]).select()
}

exports.getAllUsers = async () => {
  return await supabase.from('users').select('*')
}

exports.getUserById = async (id) => {
  return await supabase.from('users').select('*').eq('id', id).single()
}

exports.updateUser = async (id, data) => {
  return await supabase.from('users').update(data).eq('id', id).select()
}

exports.deleteUser = async (id) => {
  return await supabase.from('users').delete().eq('id', id)
}
