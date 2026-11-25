import {addReview} from "../services/reviewService.js";

export const submitReview = async (req, res) => {
  try {
    const reviewData = req.body;
    
    await addReview(reviewData);
    
    return res.status(200).json({
      success: true,
      message: "Review received successfully"
    });
  } catch (error) {
    console.error("Review submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};