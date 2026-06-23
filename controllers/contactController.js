import ContactMessage from '../models/ContactMessage.js';

// Enviar mensaje de contacto (público)
export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    const newMessage = await ContactMessage.create({ name, email, message });

    res.status(201).json({
      message: 'Mensaje enviado exitosamente',
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al enviar mensaje', error: error.message });
  }
};

// Obtener todos los mensajes (solo admin)
export const getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ messages, total: messages.length });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener mensajes', error: error.message });
  }
};

// Actualizar estado del mensaje (solo admin)
export const updateMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ message: 'Estado inválido' });
    }

    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!message) return res.status(404).json({ message: 'Mensaje no encontrado' });

    res.json({ message: 'Estado actualizado exitosamente', data: message });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar mensaje', error: error.message });
  }
};

// Eliminar mensaje (solo admin)
export const deleteMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ message: 'Mensaje no encontrado' });
    res.json({ message: 'Mensaje eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar mensaje', error: error.message });
  }
};