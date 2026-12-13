
import { useCallback, useEffect, useRef, useState } from 'react';

type Member = {
  id: string;
};

type NavigationDirection = 'previous' | 'next';

export const useProfileModal = <T extends Member>(members: T[]) => {
  const [activeMember, setActiveMember] = useState<T | null>(null);

  const previousFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasModalOpenRef = useRef(false);

  const totalMembers = members.length;
  const isModalOpen = activeMember !== null;

  const activeIndex = activeMember
    ? members.indexOf(activeMember)
    : -1;

  const navigateProfile = useCallback(
    (direction: NavigationDirection) => {
      setActiveMember((current) => {
        if (!current || totalMembers === 0) return null;

        const index = members.indexOf(current);

        const nextIndex =
          direction === 'next'
            ? (index + 1) % totalMembers
            : (index - 1 + totalMembers) % totalMembers;

        return members[nextIndex];
      });
    },
    [members, totalMembers],
  );

  const closeProfile = useCallback(() => {
    setActiveMember(null);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProfile();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateProfile('next');
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateProfile('previous');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, closeProfile, navigateProfile]);

  useEffect(() => {
    if (isModalOpen) {
      wasModalOpenRef.current = true;
      return;
    }

    if (wasModalOpenRef.current) {
      previousFocusRef.current?.focus();
      wasModalOpenRef.current = false;
    }
  }, [isModalOpen]);

  return {
    activeMember,
    setActiveMember,
    totalMembers,
    isModalOpen,
    activeIndex,
    previousFocusRef,
    closeButtonRef,
    navigateProfile,
    closeProfile,
  };
};