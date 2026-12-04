import Image from 'next/image';
import reviewData from '@/lib/googleReviews.json';

const googleProfileUrl = 'https://www.google.com/maps?cid=2136609846688019845';

export default function GoogleReviews() {
  return (
    <section className="section section-muted" id="google-reviews" aria-labelledby="google-reviews-title">
      <div className="container">
        <div className="center-head google-reviews-heading">
          <div className="eyebrow">Google Reviews</div>
          <h2 id="google-reviews-title">What our customers say</h2>
          <p>Rated 5.0 from 26 Google reviews.</p>
          <a className="btn btn-outline" href={googleProfileUrl} target="_blank" rel="noopener noreferrer">
            See all 26 reviews on Google
          </a>
        </div>
        <div className="google-reviews-grid">
          {reviewData.reviews.map((review) => {
            const avatar = review.reviewer.profile_pic?.split('/').pop()?.replace(/\.(png|jpe?g)$/i, '.webp');

            return (
              <article className="google-review-card panel" key={review.review_id}>
                <header className="google-review-person">
                  {avatar ? (
                    <Image
                      className="google-review-avatar"
                      src={`/reviews/${avatar}`}
                      alt={`Google profile photo of ${review.reviewer.name}`}
                      width={52}
                      height={52}
                      loading="lazy"
                      unoptimized
                    />
                  ) : <span className="google-review-avatar-placeholder" aria-hidden="true">{review.reviewer.name.slice(0, 1)}</span>}
                  <div>
                    <h3>{review.reviewer.name}</h3>
                    {review.reviewer.public_details && <p>{review.reviewer.public_details}</p>}
                  </div>
                </header>
                <div className="google-review-rating" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="google-review-copy">{review.text}</p>
                {review.photos.map((photo) => {
                  const photoName = photo.split('/').pop()?.replace(/\.(png|jpe?g)$/i, '.webp');
                  return photoName ? (
                    <div className="google-review-photo" key={photo}>
                      <Image
                        src={`/reviews/${photoName}`}
                        alt={`Photo shared by ${review.reviewer.name} with their Google review`}
                        fill
                        sizes="(max-width: 680px) 100vw, (max-width: 1020px) 50vw, 33vw"
                        loading="lazy"
                        unoptimized
                      />
                    </div>
                  ) : null;
                })}
                <a className="google-review-link" href={review.review_link} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.reviewer.name}’s review on Google`}>
                  View this review on Google <span aria-hidden="true">↗</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
