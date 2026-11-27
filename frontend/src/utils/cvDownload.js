import API from '../api/axios';

export const downloadCv = async () => {
  let downloadLink = '/Nabil_Ahmad_Full_Stack_Developer.pdf';

  try {
    const res = await API.get('/cv');
    const driveId = res.data?.driveId;
    const resumeUrl = res.data?.resumeUrl;

    if (driveId) {
      downloadLink = `https://drive.google.com/uc?export=download&id=${driveId}`;
    } else if (resumeUrl) {
      downloadLink = resumeUrl;
    }
  } catch (error) {
    // If backend or Drive API is unavailable, silently use the verified local PDF
    downloadLink = '/Nabil_Ahmad_Full_Stack_Developer.pdf';
  }

  const isMobile =
    typeof window !== 'undefined' &&
    /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = downloadLink;
  } else {
    const link = document.createElement('a');
    link.href = downloadLink;
    link.download = 'Nabil_Ahmad_Full_Stack_Developer.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  API.post('/stats/download').catch(() => {});

  return { downloadLink };
};

