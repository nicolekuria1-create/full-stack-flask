from datetime import datetime

from flask import Blueprint, jsonify, request

from extensions import db
from models import Task
from utils.auth import current_user_id, login_required


tasks_bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")


def parse_due_date(raw_value):
    if raw_value in (None, ""):
        return None
    try:
        return datetime.strptime(raw_value, "%Y-%m-%d").date()
    except ValueError:
        raise ValueError("due_date must be in YYYY-MM-DD format")


@tasks_bp.get("")
@login_required
def get_tasks():
    user_id = current_user_id()
    status = request.args.get("status")
    priority = request.args.get("priority")

    query = Task.query.filter_by(user_id=user_id)

    if status:
        query = query.filter_by(status=status)
    if priority:
        query = query.filter_by(priority=priority)

    tasks = query.order_by(Task.created_at.desc()).all()
    return jsonify([task.to_dict() for task in tasks]), 200


@tasks_bp.post("")
@login_required
def create_task():
    user_id = current_user_id()
    data = request.get_json() or {}

    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"error": "title is required"}), 400

    try:
        task = Task(
            title=title,
            description=(data.get("description") or "").strip() or None,
            status=(data.get("status") or "todo").strip(),
            priority=(data.get("priority") or "medium").strip(),
            due_date=parse_due_date(data.get("due_date")),
            user_id=user_id,
        )
        db.session.add(task)
        db.session.commit()
    except ValueError as exc:
        db.session.rollback()
        return jsonify({"error": str(exc)}), 400

    return jsonify(task.to_dict()), 201


@tasks_bp.get("/<int:task_id>")
@login_required
def get_task(task_id):
    user_id = current_user_id()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    if not task:
        return jsonify({"error": "Not found"}), 404
    return jsonify(task.to_dict()), 200


@tasks_bp.patch("/<int:task_id>")
@login_required
def update_task(task_id):
    user_id = current_user_id()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    if not task:
        return jsonify({"error": "Not found"}), 404

    data = request.get_json() or {}

    try:
        if "title" in data:
            new_title = (data.get("title") or "").strip()
            if not new_title:
                return jsonify({"error": "title cannot be empty"}), 400
            task.title = new_title

        if "description" in data:
            task.description = (data.get("description") or "").strip() or None

        if "status" in data:
            task.status = (data.get("status") or "").strip()

        if "priority" in data:
            task.priority = (data.get("priority") or "").strip()

        if "due_date" in data:
            task.due_date = parse_due_date(data.get("due_date"))

        db.session.commit()
    except ValueError as exc:
        db.session.rollback()
        return jsonify({"error": str(exc)}), 400

    return jsonify(task.to_dict()), 200


@tasks_bp.delete("/<int:task_id>")
@login_required
def delete_task(task_id):
    user_id = current_user_id()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    if not task:
        return jsonify({"error": "Not found"}), 404

    db.session.delete(task)
    db.session.commit()
    return "", 204
