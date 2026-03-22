import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiXCircle, FiDownload, FiClock } from 'react-icons/fi';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import api from '../services/api';

const ApplicationStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState(id || '');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchStatus(id);
    }
  }, [id]);

  const fetchStatus = async (applicationId) => {
    if (!applicationId) return;
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/loans/status/${applicationId}`);
      setStatus(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not find application. Please check the ID.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchId) {
      navigate(`/status/${searchId}`);
    }
  };

  const handleDownload = async () => {
    if (!id && !status?.id) return;
    setDownloading(true);
    const downloadId = id || status.id;
    try {
      const response = await api.get(`/loans/download/${downloadId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Sanction_Letter_${downloadId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download PDF. Document might not be ready.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-gold-600 mb-4 inline-block">
          Application Tracking
        </h1>
        <p className="text-gray-400 text-lg">Check the real-time AI assessment status of your application.</p>
      </div>

      <Card className="mb-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
          <Input
            label="Application Reference ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="e.g. APP-10294"
            className="flex-1"
            required
          />
          <Button type="submit" variant="primary" className="h-[46px] px-8 whitespace-nowrap">
            {loading ? 'Searching...' : 'Check Status'}
          </Button>
        </form>
      </Card>

      {error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 mb-8 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center">
          {error}
        </motion.div>
      )}

      {status && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-t-4 border-t-gold-500">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-8 border-b border-navy-700/50">
              <div>
                <p className="text-sm text-gray-400 font-medium mb-1">Applicant Name</p>
                <h3 className="text-2xl font-bold text-white">{status.applicantName || 'Applicant'}</h3>
                <p className="text-sm text-gray-400 mt-2">Ref: {status.id || searchId}</p>
              </div>
              <div className="mt-6 md:mt-0 flex items-center gap-4 bg-navy-900/50 px-6 py-4 rounded-xl border border-navy-700">
                {status.status?.toLowerCase() === 'approved' ? (
                  <div className="flex items-center gap-3 text-emerald-400">
                    <FiCheckCircle className="w-8 h-8 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-lg leading-tight text-white mb-0.5">Approved</p>
                      <p className="text-xs">Sanctioned</p>
                    </div>
                  </div>
                ) : status.status?.toLowerCase() === 'rejected' ? (
                  <div className="flex items-center gap-3 text-red-400">
                    <FiXCircle className="w-8 h-8 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-lg leading-tight text-white mb-0.5">Rejected</p>
                      <p className="text-xs">Application Declined</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-gold-400">
                    <FiClock className="w-8 h-8 flex-shrink-0 animate-pulse" />
                    <div>
                      <p className="font-bold text-lg leading-tight text-white mb-0.5">In Review</p>
                      <p className="text-xs">Processing</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-gray-400 mb-1">Loan Amount Requested</p>
                  <p className="text-xl font-bold text-white">${Number(status.loanAmount).toLocaleString() || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-400 mb-1">Purpose</p>
                  <p className="text-white bg-navy-900/40 inline-block px-3 py-1 rounded-lg border border-navy-700 text-sm mt-1">{status.purpose || 'N/A'}</p>
                </div>
              </div>
              
              <div className="bg-navy-900/80 rounded-xl p-6 border border-navy-700 flex flex-col justify-center h-full relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl group-hover:bg-gold-500/20 transition-colors" />
                <p className="text-sm font-medium text-gold-400 mb-2 relative z-10 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 ml-1 shadow-[0_0_8px_rgba(212,168,67,1)]" />
                  AI Assessment Reason
                </p>
                <p className="text-gray-200 leading-relaxed relative z-10">
                  {status.aiReason || status.reason || "The AI system has verified the applicant's credentials and risk profile. All criteria align with our risk management standards."}
                </p>
              </div>
            </div>

            {status.status?.toLowerCase() === 'approved' && (
              <div className="pt-8 border-t border-navy-700/50 flex justify-end">
                <Button 
                  onClick={handleDownload} 
                  variant="primary" 
                  className="flex items-center gap-3 pl-5 pr-6"
                  disabled={downloading}
                >
                  <FiDownload className={`w-5 h-5 ${downloading ? 'animate-bounce' : ''}`} />
                  {downloading ? 'Generating PDF...' : 'Download Sanction Letter'}
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default ApplicationStatus;
