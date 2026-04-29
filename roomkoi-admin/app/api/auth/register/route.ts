import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
// Prisma client import kora hoyechhe jate database-e data save kora jay
// import { prisma } from '@/lib/prisma'; 

export async function POST(req: Request) {
  try {
    const { name, email, password, phone } = await req.json();

    // Validation check
    if (!email || !password || !name) {
      return NextResponse.json(
        { message: 'Sob-gulo field puron kora proyojon' },
        { status: 400 }
      );
    }

    // Hash password toiri kora hochhe security-r jonno
    const hashedPassword = await hash(password, 12);

    // Database-e user save korar mock logic (Real project-e prisma call hobe)
    console.log("User Data:", { name, email, hashedPassword, phone });

    /* const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, phone, role: 'USER' }
    }); 
    */

    return NextResponse.json(
      { message: 'Registration sfol hoyechhe' },
      { status: 201 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { message: 'Server-e somossya hoyechhe', error: error.message },
      { status: 500 }
    );
  }
}