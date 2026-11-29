import { useEffect, useState } from 'react';

const emptyForm = { title: '', description: '', image: '', price: '', rating: '5', tag: '' };

function AddDestinationModal({ show, handleClose, handleAdd }) {
  const [form, setForm] = useState(emptyForm);

  const closeModal = () => {
    setForm(emptyForm);
    handleClose();
  };

  useEffect(() => {
    if (!show) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [show]);

  if (!show) return null;

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    handleAdd({
      ...form,
      id: Date.now(),
      price: Number(form.price),
      rating: Number(form.rating),
      tag: form.tag || 'À découvrir',
    });
    closeModal();
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeModal();
    }}>
      <section className="destination-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">AJOUTER À VOTRE CARNET</p>
            <h2 id="modal-title">Un nouveau <em>départ.</em></h2>
          </div>
          <button type="button" className="modal-close" onClick={closeModal} aria-label="Fermer">×</button>
        </div>
        <form onSubmit={submit}>
          <label>
            Destination
            <input name="title" value={form.title} onChange={update} placeholder="Ex. Kyoto, Japon" required />
          </label>
          <label>
            Quelques mots
            <textarea name="description" value={form.description} onChange={update} placeholder="Qu'est-ce qui rend ce lieu spécial ?" rows="3" required />
          </label>
          <label>
            URL de la photographie
            <input name="image" type="url" value={form.image} onChange={update} placeholder="https://..." required />
          </label>
          <div className="form-two-columns">
            <label>
              Budget estimé (€)
              <input name="price" type="number" min="1" value={form.price} onChange={update} placeholder="850" required />
            </label>
            <label>
              Note personnelle
              <select name="rating" value={form.rating} onChange={update}>
                <option value="5">5 étoiles</option>
                <option value="4">4 étoiles</option>
                <option value="3">3 étoiles</option>
                <option value="2">2 étoiles</option>
                <option value="1">1 étoile</option>
              </select>
            </label>
          </div>
          <label>
            Ambiance
            <input name="tag" value={form.tag} onChange={update} placeholder="Ex. Bord de mer, Culture..." />
          </label>
          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={closeModal}>Annuler</button>
            <button type="submit" className="submit-button">Ajouter au carnet <span>↗</span></button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddDestinationModal;
