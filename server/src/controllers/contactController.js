import Message from "../models/Message.js";

export async function createMessage(req, res) {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are all required." });
    }

    const saved = await Message.create({ name, email, message });
    return res.status(201).json({
      success: true,
      data: { id: saved._id, name: saved.name, createdAt: saved.createdAt },
    });
  } catch (err) {
    console.error("Failed to save contact message:", err.message);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}

export async function listMessages(req, res) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(100);
    return res.json({ success: true, data: messages });
  } catch (err) {
    console.error("Failed to fetch messages:", err.message);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}
