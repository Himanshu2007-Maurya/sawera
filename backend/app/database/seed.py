from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Role


DEFAULT_ROLES = [
    {
        "name": "farmer",
        "description": "Manages farmer profiles, land parcels and residue listings.",
    },
    {
        "name": "contractor",
        "description": "Provides agricultural residue collection and related services.",
    },
    {
        "name": "buyer",
        "description": "Manages buyer organizations and residue purchase bookings.",
    },
    {
        "name": "fire_officer",
        "description": "Reviews and verifies reported fire incidents.",
    },
    {
        "name": "admin",
        "description": "Manages platform operations and administrative activities.",
    },
]


def seed_roles(db: Session) -> int:
    """
    Insert default SAWERA roles without creating duplicates.

    Returns the number of newly inserted roles.
    """

    existing_roles = set(
        db.scalars(select(Role.name)).all()
    )

    new_roles = [
        Role(
            name=role["name"],
            description=role["description"],
        )
        for role in DEFAULT_ROLES
        if role["name"] not in existing_roles
    ]

    if not new_roles:
        return 0

    try:
        db.add_all(new_roles)
        db.commit()
        return len(new_roles)
    except Exception:
        db.rollback()
        raise
