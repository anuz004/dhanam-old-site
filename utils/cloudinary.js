// Cloudinary image URL helper
export function getCloudinaryUrl(publicId, transformations = {}) {
  const baseUrl = `https://res.cloudinary.com/dphxdgu4n/image/upload`;
  
  let transformString = '';
  if (Object.keys(transformations).length > 0) {
    const transforms = [];
    if (transformations.width) transforms.push(`w_${transformations.width}`);
    if (transformations.height) transforms.push(`h_${transformations.height}`);
    if (transformations.crop) transforms.push(`c_${transformations.crop}`);
    if (transformations.quality) transforms.push(`q_${transformations.quality}`);
    
    transformString = transforms.length > 0 ? `/${transforms.join(',')}` : '';
  }
  
  return `${baseUrl}${transformString}/${publicId}`;
}