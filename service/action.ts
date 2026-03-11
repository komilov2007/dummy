'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const BASE_URL = 'https://dummyjson.com';

/* LOGIN */
export async function loginAction(formData: FormData) {
  const username = formData.get('username');
  const password = formData.get('password');

  if (username === 'admin' && password === '12345') {
    const cookieStore = await cookies();

    cookieStore.set('token', 'admin-token', {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    redirect('/admin');
  }

  redirect('/login');
}

/* LOGOUT */
export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('token');
  redirect('/login');
}

/* CREATE */
export async function createProductAction(formData: FormData) {
  const newProduct = {
    title: String(formData.get('title')),
    price: Number(formData.get('price')),
    category: String(formData.get('category')),
    description: String(formData.get('description')),
    thumbnail: String(formData.get('image')),
  };

  try {
    await fetch(`${BASE_URL}/products/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    });

    revalidatePath('/');
    revalidatePath('/admin');
  } catch (error) {
    console.log('create error:', error);
  }
}

/* UPDATE */
export async function updateProductAction(formData: FormData) {
  const id = formData.get('id');

  const updatedProduct = {
    title: String(formData.get('title')),
    price: Number(formData.get('price')),
    category: String(formData.get('category')),
    description: String(formData.get('description')),
    thumbnail: String(formData.get('image')),
  };

  try {
    await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedProduct),
    });

    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/products/${id}`);
  } catch (error) {
    console.log('update error:', error);
  }
}

/* DELETE */
export async function deleteProductAction(formData: FormData) {
  const id = formData.get('id');

  try {
    await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });

    revalidatePath('/');
    revalidatePath('/admin');
  } catch (error) {
    console.log('delete error:', error);
  }
}
