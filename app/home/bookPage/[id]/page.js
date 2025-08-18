"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { fetchSelectedBook, addComment, fetchComments } from "../../../_services/yomukura-services";
import { useUserAuth } from "../../../_utils/auth-context";

export default function Page({ params }) {
  const { id } = React.use(params);
  const [book, setBook] = useState(null);
  const [comment, setComment] = useState([]);
  const [commentData, setCommentData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUserAuth();
  const [refComment, setRefComment] = useState("");

  const handleComment = (e) => {
    setRefComment(e.target.value);
  }

  const handleSubmitComment = async (e) => {
    e.preventDefault();

    const trimmedComment = refComment?.trim();
    if (!trimmedComment) return;

    try {
      const commentObj = {
        id: Math.floor(Math.random() * 10000) + 1,
        bookNum: id,
        comment: trimmedComment,
        displayName: user?.displayName?.trim() || "Anonymous",
        email: user?.email?.trim() || ""
      }
      console.log("Adding comment:", commentObj);
      await addComment(
        commentObj.id,
        commentObj.bookNum,
        commentObj.comment,
        commentObj.displayName,
        commentObj.email
      );

      const updatedComments = Array.isArray(book.comments)
        ? [...book.comments, commentObj]
        : [commentObj];

      setRefComment("");
      const commentData = await fetchComments(id);
      setComment([...commentData]);

    } catch (err) {
      console.error("Failed to add comment:", err);
    }
  };


  useEffect(() => {
    async function getBook() {
      console.log("Fetching book with ID:", id);
      const bookData = await fetchSelectedBook(id);
      const commentData = await fetchComments(id);
      setBook(bookData);
      setComment([...commentData]);
      setLoading(false);
    }
    getBook();
  }, [id]);

  return (
    <main className="w-full h-full justify-items-center pt-5">
      {user ? (
        <section>
          {loading && <p>Loading...</p>}
          {!loading && book ? (
            <main className="items-center space-y-4 p-4 w-2/3 mx-auto bg-neutral-900">
              <h2 className="text-2xl font-bold py-5 bg-gray-500 text-shadow-black">{book.title}</h2>
              <div className="flex flex-row mb-4">
                <div className="w-1/4 border-2 p-3 bg-gray-700 h-fit">
                  <Image src={book.image} alt={book.title + " cover"} className="w-50 object-cover mb-2" />
                  <p className="text-lg mb-1">Author: {book.author ? book.author : "Unknown"}</p>
                  <p className="text-lg mb-1">ID: {book.id}</p>
                  <p className="text-lg mb-1">Subjects: {book.subjects && book.subjects.length > 0 ? book.subjects.join(", ") : "None"}</p>
                </div>
                <div className="w-3/4 p-2">
                  <h3 className="text-lg font-bold">Summaries:</h3>
                  {book.summaries && book.summaries.length > 0 ? (
                    <ul>
                      {book.summaries.map((summary, index) => (
                        <li key={index} className="mb-2">
                          {summary}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No summaries available.</p>
                  )}
                  <h3 className="text-lg font-bold mt-4 border-t-2 border-t-neutral-700">Comments:</h3>
                  <form className="mb-4 grid grid-cols-6 gap-4" onSubmit={handleSubmitComment}>
                    <textarea
                      required
                      value={refComment}
                      onChange={handleComment}
                      className="border-2 border-gray-900 rounded-xl p-1 mb-2 w-full bg-white text-black resize-y col-span-6 col-start-1"
                      placeholder="Enter comment here"
                    />
                    <button
                      className="bg-blue-600 text-white rounded px-2 mt-1 w-fit h-10 border-2 col-span-1 col-start-7 hover:bg-blue-800"
                      type="submit"
                    >Comment</button>
                  </form>
                  {loading ? (
                    <div className="py-4 text-center text-gray-500">Loading comments...</div>
                  ) : comment.length > 0 ? (
                    <ul className="space-y-3">
                      {comment.map((comment) => (
                        <li key={comment.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-gray-800">
                            {comment.displayName || "Anonymous"} ({comment.email || "No email provided"})
                          </div>
                          <div className="text-gray-600">{comment.comment}</div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="py-4 text-gray-500">No comments yet. Be the first to comment!</p>
                  )}
                </div>
              </div>
            </main>
          ) : (
            !loading && <p>Book not found.</p>
          )}
        </section>
      ) : (
        <section>
          <p>You must be logged in to view this page</p>
          <p className="text-center mt-4">
            <Link href="/" className="text-blue-500 hover:underline">Go to Login</Link>
          </p>
        </section>
      )
      }
    </main>
  );
}