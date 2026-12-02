import "./SocialLinks.css";
function SocialLinks({links}) {
    const linksToSocialMedia = links.map(link => {
        return (
            <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
            >
                {link.label}
            </a>
        );
    });
    return (
        <div className="social-links">
            {linksToSocialMedia}
        </div>
    );
}
export default SocialLinks;
