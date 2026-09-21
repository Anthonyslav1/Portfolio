import { useState } from "react";

export const Portrait = ({ imgClassName, fallbackClassName, alt = "Anthony Nweke" }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div data-testid="portrait-fallback" className={fallbackClassName}>
        AN
      </div>
    );
  }
  return (
    <img
      data-testid="portrait-image"
      src="/anthony.jpg"
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={imgClassName}
    />
  );
};
