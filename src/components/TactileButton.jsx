/* From Uiverse.io by FColombati - https://uiverse.io/FColombati/spotty-snake-82 */
/* MIT License, Copyright (c) FColombati (Francesco Colombati) */

import "./TactileButton.css";

function TactileButton({
  href,
  target,
  rel,
  type = "button",
  className = "",
  children,
  ...props
}) {
  const classes = className
    ? `uiverse-pill-btn ${className}`
    : "uiverse-pill-btn";

  const content = (
    <div className="uiverse-pill-outer">
      <div className="uiverse-pill-inner">
        <span>{children}</span>
      </div>
    </div>
  );

  if (href) {
    const resolvedRel =
      rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

    return (
      <a
        href={href}
        target={target}
        rel={resolvedRel}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}

export default TactileButton;
