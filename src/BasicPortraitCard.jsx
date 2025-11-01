import React from 'react';
import PropTypes from 'prop-types';
import './BasicPortraitCard.css';

/**
 * BasicPortraitCard
 * A flexible portrait card component suitable for testimonies, VIP intros, client bios, etc.
 * - Highly themable via `accentColor` and CSS variables
 * - Variants: testimonial, vip, bio, default
 * - Accessible and motion-sensitive
 */
const BasicPortraitCard = ({
  variant = 'default',
  layout = 'vertical', // vertical | horizontal
  name = '',
  role = '',
  avatar = null, // string URL or React node
  avatarSize = 64,
  avatarAlt = '',
  content = null, // string or node
  actions = [], // [{ label, href, onClick, variant }]
  accentColor = '#0b6cff',
  size = 'md', // sm | md | lg
  className = '',
  style = {},
  children,
  animation = 'pop', // pop | fade | none
}) => {
  const rootClass = [
    'bp-card',
    `bp-variant-${variant}`,
    `bp-layout-${layout}`,
    `bp-size-${size}`,
    animation !== 'none' ? `bp-anim-${animation}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderAvatar = () => {
    if (!avatar) return null;
    const sizeStyle = { width: avatarSize, height: avatarSize, minWidth: avatarSize };
    if (React.isValidElement(avatar)) {
      return <div className="bp-avatar" style={sizeStyle}>{avatar}</div>;
    }
    // assume string url
    return (
      <div className="bp-avatar" style={sizeStyle}>
        <img src={avatar} alt={avatarAlt || name} />
      </div>
    );
  };

  return (
    <div
      className={rootClass}
      style={{ ['--bp-accent']: accentColor, ...style }}
      role="article"
      aria-label={name || variant}
    >
      <div className="bp-card-inner">
        <div className="bp-top">
          {renderAvatar()}
          <div className="bp-identity">
            <div className="bp-header">
              <div>
                {name && <div className="bp-name">{name}</div>}
                {role && <div className="bp-role">{role}</div>}
              </div>
              {variant === 'vip' && (
                <div className="bp-badge" aria-hidden>
                  VIP
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bp-main">
          <div className="bp-content">
            {content || children}
          </div>

          {actions && actions.length > 0 && (
            <div className="bp-actions" aria-label="Card actions">
              {actions.map((a, i) => {
                const key = `act-${i}`;
                if (a.href) {
                  return (
                    <a
                      key={key}
                      className={`bp-btn bp-btn-${a.variant || 'primary'}`}
                      href={a.href}
                      onClick={a.onClick}
                    >
                      {a.label}
                    </a>
                  );
                }
                return (
                  <button
                    key={key}
                    className={`bp-btn bp-btn-${a.variant || 'primary'}`}
                    onClick={a.onClick}
                    type="button"
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

BasicPortraitCard.propTypes = {
  variant: PropTypes.oneOf(['default', 'testimonial', 'vip', 'bio']),
  layout: PropTypes.oneOf(['vertical', 'horizontal']),
  name: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  role: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  avatar: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  avatarAlt: PropTypes.string,
  content: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  actions: PropTypes.array,
  accentColor: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  style: PropTypes.object,
  children: PropTypes.node,
  animation: PropTypes.oneOf(['pop', 'fade', 'none']),
};

BasicPortraitCard.defaultProps = {
  variant: 'default',
  layout: 'vertical',
  name: '',
  role: '',
  avatar: null,
  avatarAlt: '',
  content: null,
  actions: [],
  accentColor: '#0b6cff',
  size: 'md',
  className: '',
  style: {},
  children: null,
  animation: 'pop',
};

export default BasicPortraitCard;
