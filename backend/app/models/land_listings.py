from datetime import datetime
from decimal import Decimal

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    Float,
    ForeignKey,
    ForeignKeyConstraint,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
    and_,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship, foreign

from app.database.base import Base


class Land(Base):
    __tablename__ = "land"

    __table_args__ = (
        UniqueConstraint("farmer_id", "id", name="uq_land_farmer_id_id"),
        CheckConstraint("area_value > 0", name="ck_land_area_positive"),
        CheckConstraint(
            "latitude IS NULL OR (latitude >= -90 AND latitude <= 90)",
            name="ck_land_latitude_range",
        ),
        CheckConstraint(
            "longitude IS NULL OR (longitude >= -180 AND longitude <= 180)",
            name="ck_land_longitude_range",
        ),
    )

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    farmer_id: Mapped[int] = mapped_column(
        ForeignKey("farmers.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    parcel_name: Mapped[str] = mapped_column(String(150), nullable=False)
    area_value: Mapped[Decimal] = mapped_column(Numeric(12, 3), nullable=False)
    area_unit: Mapped[str] = mapped_column(String(30), nullable=False)
    crop_type: Mapped[str | None] = mapped_column(String(100))
    season: Mapped[str | None] = mapped_column(String(50))

    latitude: Mapped[float | None] = mapped_column(Float)
    longitude: Mapped[float | None] = mapped_column(Float)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    farmer = relationship("Farmer", backref="land_parcels")

    listings = relationship(
        "Listing",
        primaryjoin=lambda: and_(
            Land.id == foreign(Listing.land_id),
            Land.farmer_id == Listing.farmer_id,
        ),
        back_populates="land",
    )


class Listing(Base):
    __tablename__ = "listings"

    __table_args__ = (
        ForeignKeyConstraint(
            ["farmer_id", "land_id"],
            ["land.farmer_id", "land.id"],
            name="fk_listing_land_same_farmer",
            ondelete="RESTRICT",
        ),
        CheckConstraint(
            "quantity >= 0",
            name="ck_listing_quantity_nonnegative",
        ),
        CheckConstraint(
            "moisture_percentage IS NULL OR "
            "(moisture_percentage >= 0 AND moisture_percentage <= 100)",
            name="ck_listing_moisture_range",
        ),
        CheckConstraint(
            "asking_price IS NULL OR asking_price >= 0",
            name="ck_listing_price_nonnegative",
        ),
    )

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    farmer_id: Mapped[int] = mapped_column(
        ForeignKey("farmers.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    land_id: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        index=True,
    )

    residue_type: Mapped[str] = mapped_column(String(120), nullable=False)
    quantity: Mapped[Decimal] = mapped_column(Numeric(14, 3), nullable=False)
    quantity_unit: Mapped[str] = mapped_column(String(30), nullable=False)
    quality: Mapped[str | None] = mapped_column(Text)
    moisture_percentage: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    asking_price: Mapped[Decimal | None] = mapped_column(Numeric(14, 2))
    status: Mapped[str] = mapped_column(
        String(30),
        default="draft",
        nullable=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    farmer = relationship("Farmer", backref="residue_listings")

    land = relationship(
        "Land",
        primaryjoin=lambda: and_(
            foreign(Listing.land_id) == Land.id,
            Listing.farmer_id == Land.farmer_id,
        ),
        back_populates="listings",
    )