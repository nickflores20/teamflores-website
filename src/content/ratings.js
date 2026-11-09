// The star rating a review has on its own source, read by scripts/refresh-ratings.mjs (npm run reviews:ratings) into review-ratings.json.
// A review with no entry here shows no stars and carries a [[VERIFY]] tag. Nothing is estimated, averaged or typed in by hand.
import data from './review-ratings.json';

export const RATINGS_READ_ON = data.readOn;
export const ratingFor = (review) => data.ratings[review.id] || null;
