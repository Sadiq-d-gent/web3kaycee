import { Check } from 'lucide-react';

const VerifiedBadge = () => {
  return (
    <span className="verified-badge ml-3">
      <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />
    </span>
  );
};

export default VerifiedBadge;
