import React from 'react';
import { Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import { toast } from 'sonner';

const SocialShare = ({ url, title, description }) => {
  const shareUrl = url || window.location.href;
  const shareTitle = title || document.title;
  const shareDescription = description || '';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Lien copié dans le presse-papier !');
  };

  const shareLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: '#1877f2'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      color: '#1da1f2'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: '#0077b5'
    }
  ];

  return (
    <div className="social-share">
      <h3 className="social-share-title">Partager cet article</h3>
      <div className="social-share-buttons">
        {shareLinks.map((social) => {
          const IconComponent = social.icon;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-share-btn"
              aria-label={`Partager sur ${social.name}`}
              style={{ '--social-color': social.color }}
            >
              <IconComponent size={20} />
              <span>{social.name}</span>
            </a>
          );
        })}
        <button
          onClick={handleCopyLink}
          className="social-share-btn"
          aria-label="Copier le lien"
          style={{ '--social-color': '#6b7280' }}
        >
          <LinkIcon size={20} />
          <span>Copier</span>
        </button>
      </div>
    </div>
  );
};

export default SocialShare;
