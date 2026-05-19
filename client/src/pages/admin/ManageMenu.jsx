import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  Switch, FormControlLabel, Dialog, DialogTitle,
  DialogContent, DialogContentText, DialogActions, Button
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'

const CATEGORIES = ['Main Dish', 'Soup', 'Vegetable', 'Seafood', 'Side Dish', 'Dessert', 'Drinks']
const MAX_LEN    = 80
const emptyForm  = { name: '', description: '', price: '', category: 'Main Dish', available: true }

export default function ManageMenu() {
  const [items, setItems]               = useState([])
  const [form, setForm]                 = useState(emptyForm)
  const [errors, setErrors]             = useState({})
  const [editIndex, setEditIndex]       = useState(null)
  const [photoFile, setPhotoFile]       = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [currentPhotoPath, setCurrentPhotoPath] = useState(null)
  const [photoRemoved, setPhotoRemoved] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, index: null })
  const [search, setSearch]             = useState('')

  function fetchItems() {
    axios.get('http://localhost:1337/menu')
      .then(res => setItems(res.data))
      .catch(console.error)
  }

  useEffect(() => { fetchItems() }, [])

  const onChange = (field) => (e) => {
    let val = e.target.value
    if (field === 'name' && val.length > MAX_LEN) val = val.slice(0, MAX_LEN)
    setForm(f => ({ ...f, [field]: val }))
    setErrors(err => ({ ...err, [field]: '' }))
  }

  const validate = () => {
    const v = {}
    if (!form.name.trim())  v.name  = 'Name is required'
    if (!form.price)        v.price = 'Price is required'
    else if (isNaN(Number(form.price)) || Number(form.price) < 0) v.price = 'Enter a valid price'
    if (!form.category)     v.category = 'Category is required'
    setErrors(v)
    return Object.keys(v).length === 0
  }

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { alert('File size must be less than 5MB'); return }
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
    if (!validate()) return
    try {
      const res = await axios.post('http://localhost:1337/menu', {
        name: form.name.trim(), description: form.description.trim(),
        price: Number(form.price), category: form.category, available: form.available,
      })
      if (photoFile) {
        const fd = new FormData(); fd.append('photo', photoFile)
        await axios.post(`http://localhost:1337/menu/${res.data.item._id}/photo`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }
      alert('Menu item added!'); resetForm(); fetchItems()
    } catch { alert('Error adding menu item') }
  }

  const handleEdit = (item, index) => {
    setEditIndex(index)
    setForm({ name: item.name, description: item.description || '', price: String(item.price), category: item.category || 'Main Dish', available: item.available !== false })
    setPhotoRemoved(false); setPhotoFile(null)
    if (item.photo) { setPhotoPreview(`http://localhost:1337${item.photo}`); setCurrentPhotoPath(item.photo) }
    else { setPhotoPreview(null); setCurrentPhotoPath(null) }
  }

  const handleUpdate = async () => {
    if (!validate()) return
    try {
      const id = items[editIndex]._id
      await axios.put(`http://localhost:1337/menu/${id}`, {
        name: form.name.trim(), description: form.description.trim(),
        price: Number(form.price), category: form.category,
        available: form.available, photo: photoRemoved ? null : currentPhotoPath,
      })
      if (photoFile) {
        const fd = new FormData(); fd.append('photo', photoFile)
        await axios.post(`http://localhost:1337/menu/${id}/photo`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }
      alert('Menu item updated!'); resetForm(); fetchItems()
    } catch { alert('Error updating menu item') }
  }

  const handleDelete = async () => {
    const { index } = deleteDialog
    setDeleteDialog({ open: false, index: null })
    try {
      await axios.delete(`http://localhost:1337/menu/${items[index]._id}`)
      fetchItems()
    } catch { alert('Error deleting item') }
  }

  function resetForm() {
    setEditIndex(null); setForm(emptyForm); setErrors({})
    setPhotoFile(null); setPhotoPreview(null); setCurrentPhotoPath(null); setPhotoRemoved(false)
  }

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    (item.category || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-eatery-dark text-3xl font-bold">
          {editIndex === null ? 'Manage Menu' : 'Edit Menu Item'}
        </h1>
        <p className="text-eatery-brown/60 font-body text-sm mt-1">
          {editIndex === null ? 'Add new dishes to your menu' : `Editing: ${form.name}`}
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-6">

        {/* ── Form ── */}
        <div className="card h-fit">
          <h2 className="form-heading">
            {editIndex === null ? '＋ Add Menu Item' : '✏️ Edit Item'}
          </h2>
          <div className="flex flex-col gap-4">

            {/* Name */}
            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Dish Name</label>
              <input
                type="text"
                value={form.name}
                onChange={onChange('name')}
                maxLength={MAX_LEN}
                placeholder="e.g. Adobong Baboy"
                className={`w-full border rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all ${errors.name ? 'border-eatery-red' : 'border-eatery-brown/30'}`}
              />
              {errors.name
                ? <p className="text-eatery-red text-xs mt-1">{errors.name}</p>
                : <p className="text-eatery-brown/50 text-xs mt-1">{form.name.length}/{MAX_LEN}</p>
              }
            </div>

            {/* Description */}
            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={onChange('description')}
                placeholder="e.g. Slow-cooked pork adobo with bay leaves and vinegar..."
                className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all resize-none"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Price (₱)</label>
              <input
                type="number"
                value={form.price}
                onChange={onChange('price')}
                min={0}
                step={0.01}
                placeholder="0.00"
                className={`w-full border rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all ${errors.price ? 'border-eatery-red' : 'border-eatery-brown/30'}`}
              />
              {errors.price && <p className="text-eatery-red text-xs mt-1">{errors.price}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-eatery-brown text-xs font-semibold uppercase tracking-wide mb-1">Category</label>
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all bg-white"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Available toggle */}
            <div className="flex items-center gap-3">
              <span className="text-eatery-brown text-xs font-semibold uppercase tracking-wide">Available on menu</span>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.available}
                    onChange={e => setForm(f => ({ ...f, available: e.target.checked }))}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#D4A017' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#D4A017' },
                    }}
                  />
                }
                label=""
              />
            </div>

            {/* Photo upload */}
            <div className="rounded-xl border-2 border-dashed border-eatery-gold/40 p-4 bg-eatery-light/50">
              <div className="flex items-center gap-3 flex-wrap">
                <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-eatery-gold text-eatery-brown text-xs font-body font-medium cursor-pointer hover:bg-eatery-light transition-colors">
                  <PhotoCameraIcon fontSize="small" />
                  Upload Photo
                  <input hidden accept="image/*" type="file" onChange={handlePhotoChange} />
                </label>
                {photoPreview ? (
                  <>
                    <img
                      src={photoPreview}
                      alt="preview"
                      className="w-14 h-14 rounded-lg object-cover border-2 border-eatery-gold/40"
                    />
                    {editIndex !== null && (
                      <button
                        onClick={handleRemovePhoto}
                        className="px-3 py-1.5 rounded-lg border border-eatery-red/40 text-eatery-red text-xs font-body hover:bg-eatery-red hover:text-white transition-all"
                      >
                        Remove
                      </button>
                    )}
                  </>
                ) : (
                  <span className="text-eatery-brown/50 text-xs font-body">Max 5MB · JPG, PNG, WEBP</span>
                )}
              </div>
            </div>

            {/* Submit */}
            {editIndex === null ? (
              <button
                onClick={handleAdd}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-eatery-gold text-eatery-dark font-body font-bold hover:bg-yellow-400 transition-colors"
              >
                <AddIcon fontSize="small" /> Add to Menu
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleUpdate}
                  className="flex-1 py-3 rounded-xl bg-eatery-dark text-eatery-cream font-body font-bold hover:bg-eatery-brown transition-colors text-sm"
                >
                  Update Item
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
          <div className="p-5 border-b border-eatery-light flex items-center justify-between flex-wrap gap-3">
            <h2 className="font-display text-eatery-dark text-lg font-semibold">
              Menu Items <span className="text-eatery-gold">({items.length})</span>
            </h2>
            <input
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border border-eatery-gold/40 rounded-lg px-3 py-1.5 text-sm font-body focus:outline-none focus:border-eatery-gold bg-eatery-cream text-eatery-dark w-48"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-eatery-light border-b-2 border-eatery-gold/20">
                  {['Photo', 'Name', 'Description', 'Category', 'Price', 'Avail.', '', ''].map((h, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-widest text-eatery-brown/70"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-eatery-brown/60 font-body text-sm">
                      {items.length === 0 ? 'No menu items yet. Add your first dish!' : 'No results found.'}
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => {
                    const realIndex = items.findIndex(i => i._id === item._id)
                    return (
                      <tr
                        key={item._id}
                        className={`border-b border-eatery-light hover:bg-eatery-cream transition-colors ${editIndex === realIndex ? 'bg-eatery-light' : 'bg-white'}`}
                      >
                        <td className="px-4 py-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-eatery-light flex items-center justify-center">
                            {item.photo
                              ? <img src={`http://localhost:1337${item.photo}`} alt={item.name} className="w-full h-full object-cover" />
                              : <span className="text-lg">🍽️</span>
                            }
                          </div>
                        </td>
                        <td className="px-4 py-3 font-body text-eatery-dark font-semibold text-sm max-w-[130px]">
                          {item.name}
                        </td>
                        <td className="px-4 py-3 font-body text-eatery-brown/70 text-xs max-w-[180px]">
                          <span className="line-clamp-2">{item.description || '—'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="category-badge">{item.category}</span>
                        </td>
                        <td className="px-4 py-3 font-body font-bold text-eatery-red text-sm">
                          ₱{Number(item.price).toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${item.available !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                            {item.available !== false ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => handleEdit(item, realIndex)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-eatery-gold text-eatery-brown text-xs font-body font-medium hover:bg-eatery-gold hover:text-eatery-dark transition-all"
                          >
                            <EditIcon sx={{ fontSize: 14 }} /> Edit
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setDeleteDialog({ open: true, index: realIndex })}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-eatery-red/40 text-eatery-red text-xs font-body font-medium hover:bg-eatery-red hover:text-white transition-all"
                          >
                            <DeleteIcon sx={{ fontSize: 14 }} /> Delete
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete dialog */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, index: null })}
        PaperProps={{ sx: { borderRadius: '12px', padding: '8px' } }}>
        <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#2C1A0E' }}>Delete Menu Item?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontFamily: 'Lato, sans-serif', color: '#6B3A2A' }}>
            Delete <strong>{deleteDialog.index !== null ? items[deleteDialog.index]?.name : ''}</strong>? This cannot be undone.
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
