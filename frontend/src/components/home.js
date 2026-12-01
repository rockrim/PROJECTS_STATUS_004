import React, { useEffect, useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import AxiosInstance from './axios';
import dayjs from 'dayjs';
import { Box, IconButton } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import {Link} from 'react-router-dom'

const Home = () => {
  const [myData, setMyData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const GetData = () => {
    AxiosInstance.get('project/')
      .then((res) => {
        setMyData(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    GetData();
  }, []);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Project Name',
      },
      {
        accessorKey: 'status',
        header: 'Status',
      },
      {
        accessorKey: 'comments',
        header: 'Comments',
      },
      {
        accessorFn: (row) => dayjs(row.start_date).format('DD-MM-YYYY'),
        header: 'Start Date',
      },
      {
        accessorFn: (row) => dayjs(row.end_date).format('DD-MM-YYYY'),
        header: 'End Date',
      },
    ],
    []
  );

  return (
    <div>
      <MaterialReactTable
        columns={columns}
        data={myData}
        state={{ isLoading }}
        enableRowActions
        renderRowActions={({ row }) => (
          <Box sx={{ display: 'flex', flexWrap: 'nowrap', gap: '8px' }}>
            <IconButton color="secondary" component={Link} to={`/edit/${row.original.id}`}>
              <EditIcon />
            </IconButton>
            <IconButton color="error" onClick={() => console.log('Delete:', row.original)}>
              <DeleteIcon />
            </IconButton>
          </Box>
        )}
      />
    </div>
  );
};

export default Home;
