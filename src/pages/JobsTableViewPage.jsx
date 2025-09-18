import * as React from 'react';
import { Link } from 'react-router-dom';
import { DataGrid } from '@mui/x-data-grid';
import { toast } from 'react-toastify';
import { FaArrowLeft } from 'react-icons/fa';
import { Box, Divider, Drawer, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const locationColors = {
  'Boston, MA': '#60a5fa',     // blue
  'Miami, FL': '#34d399',      // green
  'Brooklyn, NY': '#f59e0b',   // amber
  'Pheonix, AZ': '#f87171',    // red
  'Atlanta, GA': '#a78bfa',    // purple
  'Portland, OR': '#f472b6',   // pink
};

// eslint-disable-next-line react/prop-types
const JobsTableViewPage = ({ deleteJob }) => {
  const [jobs, setJobs] = React.useState([]);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [selectedJob, setSelectedJob] = React.useState(null);
  

  const loadTable = () => {
    fetch('/api/jobs')
      .then((res) => res.json())
      .then(setJobs)
      .catch((err) => console.error('Failed to load jobs', err));
  };

  React.useEffect(() => loadTable(), []);

  const onDeleteClick = (jobId) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    deleteJob(jobId);
    loadTable()
    toast.success('Job deleted successfully');
  };

  const onViewClick = (job) => {
    setSelectedJob(job);
    setDrawerOpen(true);
  };

  const columns = [
    { field: 'title', headerName: 'Title', flex: 1 },
    { field: 'type', headerName: 'Type', flex: 1 },
        {
      field: 'location',
      headerName: 'Location',
      flex: 1,
      renderCell: (params) => {
        const color = locationColors[params.value] || '#94a3b8'; // default gray
        return (
          <span
            style={{
              backgroundColor: color,
              color: '#fff',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '0.9rem',
              fontWeight: 500,
            }}
          >
            {params.value}
          </span>
        );
      },
    },
    { field: 'salary', headerName: 'Salary', flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      sortable: false,
      align: 'center',        // center cell content
      headerAlign: 'center',  // center header text
      renderCell: (params) => (
        <div className="flex justify-center gap-2 w-full h-full">
          <button
            onClick={() => onViewClick(params.row)}
            style={{ height: 28, marginTop: 'auto', marginBottom: 'auto' }}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm font-medium"
          >
            View
          </button>
          <Link
            to={`/edit-job/${params.row.id}`}
            style={{ height: 28, marginTop: 'auto', marginBottom: 'auto' }}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-md text-sm font-medium"
          >
            Edit
          </Link>
          <button
            onClick={() => onDeleteClick(params.row.id)}
            style={{ height: 28, marginTop: 'auto', marginBottom: 'auto' }}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <section className="p-6 max-w-6xl mx-auto">
      <Link
        to="/"
        className="text-indigo-600 hover:text-indigo-700 flex items-center mb-4 font-medium"
      >
        <FaArrowLeft className="mr-2" /> Back
      </Link>

      <div className="bg-white rounded-xl shadow-md p-4">
        <DataGrid
          rows={jobs}
          columns={columns}
          getRowId={(row) => row.id}
          pageSizeOptions={[5, 10, 15]}
          initialState={{ pagination: { paginationModel: { pageSize: 15 } } }}
          autoHeight
          disableRowSelectionOnClick
          sx={{
            border: 0,
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#f1f5f9',
              fontWeight: 600,
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: '#f9fafb',
            },
          }}
        />
      </div>
      {/* Drawer for Job Details */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 360, p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" fontWeight={600}>
              Job Details
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ my: 2 }} />
          {selectedJob ? (
            <>
              <Typography variant="subtitle1" fontWeight={600}>
                {selectedJob.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedJob.type} | {selectedJob.location}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Salary:</strong> {selectedJob.salary}
              </Typography>
              <Typography variant="body1" sx={{ mt: 2 }}>
                {selectedJob.description}
              </Typography>
              {selectedJob.company && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" fontWeight={600}>
                    Company
                  </Typography>
                  <Typography variant="body2">
                    {selectedJob.company.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedJob.company.description}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Email: {selectedJob.company.contactEmail}
                  </Typography>
                  <Typography variant="body2">
                    Phone: {selectedJob.company.contactPhone}
                  </Typography>
                </Box>
              )}
            </>
          ) : (
            <Typography variant="body2">No job selected.</Typography>
          )}
        </Box>
      </Drawer>
    </section>
  );
};

export default JobsTableViewPage;
