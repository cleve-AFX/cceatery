import { useState, useEffect } from 'react'
import axios from 'axios'
import { Avatar, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'

const MAX_LEN = 60

function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(p => p[0]?.toUpperCase() || '').join('').slice(0, 2)
}

export default function ManageUsers() {
  const [users, setUsers]               = useState([])
  const [name, setName]                 = useState('')
  const [email, setEmail]               = useState('')
  const [password, setPassword]         = useState('')
  const [editIndex, setEditIndex]       = useState(null)
  const [photoFile, setPhotoFile]       = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [currentPhotoPath, setCurrentPhotoPath] = useState(null)
  const [photoRemoved, setPhotoRemoved] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, index: null })

  function fetchUsers() {
    axios.get('http://localhost:1337/users-db')
      .then(res => setUsers(res.data))
      .catch(console.error)
  }

  useEffect(() => { fetchUsers() }, [])

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { alert('File must be less than 5MB'); return }
    setPhotoFile(file); setPhotoRemoved(false)
    const reader = new FileReader()
    reader.onloadend = () => setPhotoPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = () => {
    setPhotoPreview(null); setPhotoFile(null)
    setPhotoRemoved(true); setCurrentPhotoPath(null)
  }

  const handleAdd = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) { alert('All fields are required'); return }
    try {
      const res = await axios.post('http://localhost:1337/add-user-db', { name, email, password })
      if (photoFile) {
        const fd = new FormData(); fd.append('photo', photoFile)
        await axios.post(`http://localhost:1337/upload-user-photo-db/${res.data.user._id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }
      alert('User added!'); resetForm(); fetchUsers()
    } catch { alert('Error adding user — email may already exist') }
  }

  const handleEdit = (user, index) => {
    setEditIndex(index); setName(user.name); setEmail(user.email); setPassword(user.password)
    setPhotoRemoved(false); setPhotoFile(null)
    if (user.photo) { setPhotoPreview(`http://localhost:1337${user.photo}`); setCurrentPhotoPath(user.photo) }
    else { setPhotoPreview(null); setCurrentPhotoPath(null) }
  }

  const handleUpdate = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) { alert('All fields are required'); return }
    try {
      const id = users[editIndex]._id
      await axios.put(`http://localhost:1337/edit-user-db/${id}`, {
        name, email, password, photo: photoRemoved ? null : currentPhotoPath
      })
      if (photoFile) {
        const fd = new FormData(); fd.append('photo', photoFile)
        await axios.post(`http://localhost:1337/upload-user-photo-db/${id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }
      alert('User updated!'); resetForm(); fetchUsers()
    } catch { alert('Error updating user') }
  }

  const handleDelete = async () => {
    const { index } = deleteDialog
    setDeleteDialog({ open: false, index: null })
    try {
      await axios.delete(`http://localhost:1337/delete-user-db/${users[index]._id}`)
      fetchUsers()
    } catch { alert('Error deleting user') }
  }

  function resetForm() {
    setEditIndex(null); setName(''); setEmail(''); setPassword('')
    setPhotoFile(null); setPhotoPreview(null); setCurrentPhotoPath(null); setPhotoRemoved(false)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-eatery-dark text-3xl font-bold">
          {editIndex === null ? 'Manage Users' : 'Edit User'}
        </h1>
        <p className="text-eatery-brown/60 font-body text-sm mt-1">Admin accounts with panel access</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6">

        {/* ── Form ── */}
        <div className="card h-fit">
          <h2 className="form-heading">
            {editIndex === null ? '＋ Add User' : '✏️ Edit User'}
          </h2>
          <div className="flex flex-col gap-4">

            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value.slice(0, MAX_LEN))}
                placeholder="Full name"
                className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all"
              />
              <p className="text-eatery-brown/50 text-xs mt-1">{name.length}/{MAX_LEN}</p>
            </div>

            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value.slice(0, MAX_LEN))}
                placeholder="admin@eatery.com"
                className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all"
              />
            </div>

            {/* Photo */}
            <div className="rounded-xl border-2 border-dashed border-eatery-gold/40 p-4 bg-eatery-light/50">
              <div className="flex items-center gap-3 flex-wrap">
                <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-eatery-gold text-eatery-brown text-xs font-body font-medium cursor-pointer hover:bg-eatery-light transition-colors">
                  <PhotoCameraIcon fontSize="small" />
                  Upload Photo
                  <input hidden accept="image/*" type="file" onChange={handlePhotoChange} />
                </label>
                {photoPreview ? (
                  <>
                    <Avatar src={photoPreview} sx={{ width: 48, height: 48, border: '2px solid #D4A017' }}>
                      {getInitials(name)}
                    </Avatar>
                    {editIndex !== null && (
                      <button
                        onClick={handleRemovePhoto}
                        className="px-3 py-1.5 rounded-lg border border-eatery-red/40 text-eatery-red text-xs font-body hover:bg-eatery-red hover:text-white transition-all"
                      >
                        Remove
                      </button>
                    )}
                  </>
                ) : name ? (
                  <Avatar sx={{ width: 48, height: 48, bgcolor: '#2C1A0E', color: '#D4A017', fontSize: '16px', fontWeight: 700 }}>
                    {getInitials(name)}
                  </Avatar>
                ) : null}
              </div>
            </div>

            {editIndex === null ? (
              <button
                onClick={handleAdd}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-eatery-gold text-eatery-dark font-body font-bold hover:bg-yellow-400 transition-colors"
              >
                <AddIcon fontSize="small" /> Add User
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleUpdate}
                  className="flex-1 py-3 rounded-xl bg-eatery-dark text-eatery-cream font-body font-bold hover:bg-eatery-brown transition-colors text-sm"
                >
                  Update
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 py-3 rounded-xl border border-eatery-brown/30 text-eatery-brown font-body font-medium hover:bg-eatery-light transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Table ── */}
        <div className="card overflow-hidden p-0">
          <div className="p-5 border-b border-eatery-light">
            <h2 className="font-display text-eatery-dark text-lg font-semibold">
              User List <span className="text-eatery-gold">({users.length})</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-eatery-light border-b-2 border-eatery-gold/20">
                  {['Photo', 'Name', 'Email', 'Password', '', ''].map((h, i) => (
                    <th key={i} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-widest text-eatery-brown/70">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-eatery-brown/60 font-body text-sm">
                      No users yet.
                    </td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr
                      key={user._id}
                      className={`border-b border-eatery-light hover:bg-eatery-cream transition-colors ${editIndex === index ? 'bg-eatery-light' : 'bg-white'}`}
                    >
                      <td className="px-4 py-3">
                        <Avatar
                          src={user.photo ? `http://localhost:1337${user.photo}` : undefined}
                          sx={{ width: 40, height: 40, bgcolor: '#2C1A0E', color: '#D4A017', fontSize: '13px', fontWeight: 700 }}
                        >
                          {getInitials(user.name)}
                        </Avatar>
                      </td>
                      <td className="px-4 py-3 font-body text-eatery-dark font-semibold text-sm">{user.name}</td>
                      <td className="px-4 py-3 font-body text-eatery-brown text-sm">{user.email}</td>
                      <td className="px-4 py-3 font-body text-eatery-brown/60 text-sm tracking-widest">
                        {'•'.repeat(Math.min(user.password.length, 10))}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleEdit(user, index)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-eatery-gold text-eatery-brown text-xs font-body font-medium hover:bg-eatery-gold hover:text-eatery-dark transition-all"
                        >
                          <EditIcon sx={{ fontSize: 14 }} /> Edit
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setDeleteDialog({ open: true, index })}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-eatery-red/40 text-eatery-red text-xs font-body font-medium hover:bg-eatery-red hover:text-white transition-all"
                        >
                          <DeleteIcon sx={{ fontSize: 14 }} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, index: null })}
        PaperProps={{ sx: { borderRadius: '12px', padding: '8px' } }}>
        <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#2C1A0E' }}>Delete User?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontFamily: 'Lato, sans-serif', color: '#6B3A2A' }}>
            Delete <strong>{deleteDialog.index !== null ? users[deleteDialog.index]?.name : ''}</strong>? This cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ padding: '12px 24px 20px', gap: 1 }}>
          <Button onClick={() => setDeleteDialog({ open: false, index: null })} variant="outlined"
            sx={{ textTransform: 'none', borderColor: '#c8c0b4', color: '#6B3A2A', borderRadius: '6px' }}>
            Cancel
          </Button>
          <Button onClick={handleDelete} variant="contained"
            sx={{ textTransform: 'none', fontWeight: 600, bgcolor: '#C0392B', borderRadius: '6px', '&:hover': { bgcolor: '#a93226' } }}>
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}
