import { db } from "../_utils/firebase";
import {
  collection,
  getDocs,
  addDoc,
  query,
  orderBy,
  where
} from "firebase/firestore";


export async function fetchBooks() {
  try {
    const q = query(collection(db, "books"), orderBy("id"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error("Error fetching books:", err);
    return [];
  }
}

export async function fetchSelectedBook(bookId) {
  try {
    const q = query(collection(db, "books"), orderBy("id"));
    const snapshot = await getDocs(q);
    const books = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return books.find(book => book.id === parseInt(bookId));
  } catch (err) {
    console.error("Error fetching books:", err);
    return [];
  }
}

export async function addBook(id, title, image, author, summaries = [], subjects = []) {
  if (!title || !author) throw new Error("Title and author required!");

  try {
    await addDoc(collection(db, "books"), {
      id,
      title,
      image,
      author,
      summaries,
      subjects,
    });
  } catch (err) {
    console.error("Error adding book:", err);
    throw err;
  }
}

export async function addComment(id, bookNum, comment, displayName, email) {
  if (typeof comment !== "string" || comment.trim() === "") {
    throw new Error("Comment must be a non-empty string");
  }
  try {
    await addDoc(collection(db, "comments"), {
      id,
      bookNum,
      comment,
      displayName,
      email
    });
  } catch (error) {
    console.error("Error adding comment:", error);
  }
}

export async function fetchComments(bookId) {
  try {
    const q = query(
      collection(db, "comments"),
      where("bookNum", "==", bookId)
    );
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
    
  } catch (err) {
    console.error("Error fetching comments:", err);
    return [];
  }
}