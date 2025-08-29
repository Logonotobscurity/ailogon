
"use client";

import { useEffect } from 'react';
import { useStore } from './use-store';

export const usePageContext = (pageName: string) => {
    const setPageContext = useStore(s => s.setPageContext);

    useEffect(() => {
        setPageContext(pageName);
    }, [pageName, setPageContext]);
};
