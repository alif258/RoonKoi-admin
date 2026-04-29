import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. GET: Shob properties ebong tader units fetch kora
export async function GET() {
  try {
    const properties = await prisma.property.findMany({
      include: {
        rooms: true, // Protiti property-r room list-o niye ashbe
        manager: {
          select: { name: true, email: true }
        }
      }
    });

    return NextResponse.json(properties, { status: 200 });
  } catch (error) {
    console.error("Property fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 });
  }
}

// 2. POST: Naya property create kora
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, address, city, ownerName, ownerRent, managerId } = body;

    const newProperty = await prisma.property.create({
      data: {
        name,
        address,
        city,
        ownerName,
        ownerRent: ownerRent ? parseFloat(ownerRent) : null,
        managerId
      },
    });

    return NextResponse.json(newProperty, { status: 201 });
  } catch (error) {
    console.error("Property creation error:", error);
    return NextResponse.json({ error: "Failed to create property" }, { status: 500 });
  }
}

// 3. PUT: Existing property update kora
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, address, city, ownerName, ownerRent, managerId } = body;

    if (!id) {
      return NextResponse.json({ error: "Property ID is required" }, { status: 400 });
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: {
        name,
        address,
        city,
        ownerName,
        ownerRent: ownerRent ? parseFloat(ownerRent) : undefined,
        managerId
      },
    });

    return NextResponse.json(updatedProperty, { status: 200 });
  } catch (error) {
    console.error("Property update error:", error);
    return NextResponse.json({ error: "Failed to update property" }, { status: 500 });
  }
}

// 4. DELETE: Property remove kora
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: "Property ID is required" }, { status: 400 });
    }

    await prisma.property.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Property deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Property deletion error:", error);
    return NextResponse.json({ error: "Failed to delete property" }, { status: 500 });
  }
}