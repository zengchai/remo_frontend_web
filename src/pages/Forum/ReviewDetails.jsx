import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spin, Card, Image } from "antd";
import PageHeader from "../../component/PageHeader";
import {
  fetchReviewDetailsById,
  fetchReviewImageId,
} from "../../features/forum/forumService";
import { fetchUserImageId } from "../../features/user/userService";

const ReviewDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [reviewData, setReviewData] = useState(null);
  const [reviewImage, setReviewImage] = useState();
  const [userImage, setUserImage] = useState();

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await fetchReviewDetailsById(id);
        if (res.success) {
          setReviewData(res.data);
          if (res.data.reviewImageId) {
            const img = await fetchReviewImageId(res.data.reviewImageId);
            setReviewImage(img);
          }
          if (res.data.userImageId) {
            const img = await fetchUserImageId(res.data.userImageId);
            setUserImage(img);
          }
        }
      } catch (err) {
        console.error("Failed to fetch review:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReview();
  }, [id]);

  if (loading) {
    return <Spin fullscreen />;
  }

  if (!reviewData) {
    return (
      <div className="text-center text-red-500 mt-10">Review not found</div>
    );
  }
  return (
    <div className="p-6 min-h-[calc(100vh-64px)] pt-[80px] flex flex-col">
      <PageHeader title="Review Details" id={reviewData.id} />

      <div className="flex flex-col lg:flex-row flex-1 mt-4 rounded shadow overflow-hidden">
        {/* Left: Review Image */}
        <div className="w-full lg:w-1/2 bg-gray-50 flex items-center justify-center">
          {reviewImage ? (
            <Image
              src={reviewImage}
              alt="Review"
              width={300}
              height={300}
              className="rounded shadow"
            />
          ) : (
            <p className="text-gray-400">No image available</p>
          )}
        </div>

        {/* Right: Review Info */}
        <div className="w-full lg:w-1/2 p-6 bg-white flex flex-col gap-4 overflow-hidden">
          <div className="flex items-center gap-4">
            <Image
              src={userImage}
              alt="User"
              width={50}
              height={50}
              style={{ borderRadius: "100%" }}
              fallback="https://via.placeholder.com/50"
            />
            <div>
              <h3 className="text-lg font-semibold">{reviewData.userName}</h3>
              <p className="text-gray-500 text-sm">{reviewData.createdAt}</p>
            </div>
          </div>

          {/* Brand/Model Box */}
          <div className="border rounded shadow p-4">
            <p className="text-sm text-gray-500 mb-1">Brand / Model</p>
            <p className="font-medium">
              {reviewData.brand} {reviewData.model}
            </p>
          </div>

          {/* Review Content Box */}
          <div className="border rounded shadow p-4 flex-1 overflow-auto">
            <p className="text-sm text-gray-500 mb-1">Review</p>
            <p className="text-base whitespace-pre-line">{reviewData.review}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewDetails;
