from flask import Blueprint, jsonify, request

from extensions import db
from models import Note
from utils.auth import current_user_id, login_required


notes_bp = Blueprint("notes", __name__, url_prefix="/api/notes")


@notes_bp.get("")
@login_required
def get_notes():
    user_id = current_user_id()
    notes = Note.query.filter_by(user_id=user_id).order_by(Note.updated_at.desc()).all()
    return jsonify([note.to_dict() for note in notes]), 200


@notes_bp.post("")
@login_required
def create_note():
    user_id = current_user_id()
    data = request.get_json() or {}

    title = (data.get("title") or "").strip()
    content = (data.get("content") or "").strip()

    if not title or not content:
        return jsonify({"error": "title and content are required"}), 400

    note = Note(title=title, content=content, user_id=user_id)
    db.session.add(note)
    db.session.commit()

    return jsonify(note.to_dict()), 201


@notes_bp.get("/<int:note_id>")
@login_required
def get_note(note_id):
    user_id = current_user_id()
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Not found"}), 404
    return jsonify(note.to_dict()), 200


@notes_bp.patch("/<int:note_id>")
@login_required
def update_note(note_id):
    user_id = current_user_id()
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Not found"}), 404

    data = request.get_json() or {}

    if "title" in data:
        title = (data.get("title") or "").strip()
        if not title:
            return jsonify({"error": "title cannot be empty"}), 400
        note.title = title

    if "content" in data:
        content = (data.get("content") or "").strip()
        if not content:
            return jsonify({"error": "content cannot be empty"}), 400
        note.content = content

    db.session.commit()
    return jsonify(note.to_dict()), 200


@notes_bp.delete("/<int:note_id>")
@login_required
def delete_note(note_id):
    user_id = current_user_id()
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Not found"}), 404

    db.session.delete(note)
    db.session.commit()
    return "", 204
