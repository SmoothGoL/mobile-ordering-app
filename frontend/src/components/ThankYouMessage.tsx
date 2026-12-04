type ThankYouMessageProps = {
  userName: string;
};

export default function ThankYouMessage({ userName }: ThankYouMessageProps) {
  return (
    <div
      id="thank-you-message-container"
      className="thank-you-message-container"
      role="status"
    >
      <p className="thank-you-message">
        Thanks, {userName}! Your order is on its way!
      </p>
    </div>
  );
}
