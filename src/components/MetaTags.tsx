import React from 'react';
import { Helmet } from 'react-helmet-async';

interface MetaTagsProps {
  title?: string;
  description?: string;
}

const MetaTags: React.FC<MetaTagsProps> = ({ 
  title = "MediCompare | Prescription Medicine Price Comparison UK",
  description = "Compare prescription medicine prices across the UK. Find the cheapest pharmacies for Paracetamol, Ibuprofen, and more with our AI-powered platform."
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="theme-color" content="#0A1628" />
    </Helmet>
  );
};

export default MetaTags;
