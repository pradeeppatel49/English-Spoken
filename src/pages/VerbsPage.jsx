import { useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Chip, FormControl, Grid, InputAdornment, InputLabel,
  MenuItem, Pagination, Paper, Select, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography, useMediaQuery
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { verbs } from '../data/verbsData';

const pageSizeOptions = [20, 50, 100];
const categoryOptions = ['All Verbs', 'Regular', 'Irregular'];

export default function VerbsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Verbs');
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(1);
  const isMobile = useMediaQuery('(max-width: 900px)');

  const filteredVerbs = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return verbs.filter((verb) => {
      const matchesCategory = category === 'All Verbs' || verb.category === category;
      const matchesSearch = !query || [
        verb.v1,
        verb.v1Pronunciation,
        verb.v2,
        verb.v2Pronunciation,
        verb.v3,
        verb.v3Pronunciation,
        verb.hindiMeaning,
      ].some((value) => value.toLocaleLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const pageCount = Math.max(1, Math.ceil(filteredVerbs.length / pageSize));
  const pageVerbs = filteredVerbs.slice((page - 1) * pageSize, page * pageSize);
  const setSearchValue = (value) => {
    setSearch(value);
    setPage(1);
  };
  const setCategoryValue = (value) => {
    setCategory(value);
    setPage(1);
  };
  const setPageSizeValue = (value) => {
    setPageSize(value);
    setPage(1);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, maxWidth: 1600, mx: 'auto' }}>
      <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, mb: 1 }}>
        Common English Verbs
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Learn {verbs.length} commonly used verbs with V1, V2, V3, Hindi pronunciation, and meaning.
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
        <TextField
          label="Search verbs"
          placeholder="Search V1, V2, V3, or Hindi meaning"
          value={search}
          onChange={(event) => setSearchValue(event.target.value)}
          sx={{ flex: '1 1 300px', maxWidth: { md: 460 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <FormControl sx={{ minWidth: 170 }}>
          <InputLabel id="verb-category-label">Category</InputLabel>
          <Select
            labelId="verb-category-label"
            value={category}
            label="Category"
            onChange={(event) => setCategoryValue(event.target.value)}
          >
            {categoryOptions.map((option) => (
              <MenuItem key={option} value={option}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel id="verb-page-size-label">Per page</InputLabel>
          <Select
            labelId="verb-page-size-label"
            value={pageSize}
            label="Per page"
            onChange={(event) => setPageSizeValue(event.target.value)}
          >
            {pageSizeOptions.map((option) => (
              <MenuItem key={option} value={option}>{option} verbs</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1.5 }}>
        <Typography color="text.secondary">
          Showing {filteredVerbs.length ? (page - 1) * pageSize + 1 : 0}–
          {Math.min(page * pageSize, filteredVerbs.length)} of {filteredVerbs.length} verbs
        </Typography>
        <Chip label={`${verbs.filter((verb) => verb.category === 'Regular').length} regular · ${verbs.filter((verb) => verb.category === 'Irregular').length} irregular`} />
      </Box>

      {isMobile ? (
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {pageVerbs.map((verb) => (
            <Card key={verb.id}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Typography variant="h6" fontWeight={800}>
                    {verb.serialNumber}. {verb.v1}
                  </Typography>
                  <Chip size="small" label={verb.category} color={verb.category === 'Regular' ? 'primary' : 'secondary'} />
                </Box>
                <Grid container spacing={1}>
                  {[
                    ['V1', verb.v1, verb.v1Pronunciation],
                    ['V2', verb.v2, verb.v2Pronunciation],
                    ['V3', verb.v3, verb.v3Pronunciation],
                  ].map(([label, form, pronunciation]) => (
                    <Grid key={label} size={4}>
                      <Paper variant="outlined" sx={{ p: 1, height: '100%' }}>
                        <Typography variant="caption" color="text.secondary">{label}</Typography>
                        <Typography fontWeight={700}>{form}</Typography>
                        <Typography variant="body2">{pronunciation}</Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
                <Typography sx={{ mt: 1.5 }}><b>Hindi Meaning:</b> {verb.hindiMeaning}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
          <Table size="small" aria-label="English verb forms and Hindi meanings" sx={{ minWidth: 1000 }}>
            <TableHead>
              <TableRow>
                <TableCell>No.</TableCell>
                <TableCell>V1</TableCell>
                <TableCell>V1 Pronunciation</TableCell>
                <TableCell>V2</TableCell>
                <TableCell>V2 Pronunciation</TableCell>
                <TableCell>V3</TableCell>
                <TableCell>V3 Pronunciation</TableCell>
                <TableCell>Hindi Meaning</TableCell>
                <TableCell>Category</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pageVerbs.map((verb) => (
                <TableRow key={verb.id} hover>
                  <TableCell>{verb.serialNumber}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{verb.v1}</TableCell>
                  <TableCell>{verb.v1Pronunciation}</TableCell>
                  <TableCell>{verb.v2}</TableCell>
                  <TableCell>{verb.v2Pronunciation}</TableCell>
                  <TableCell>{verb.v3}</TableCell>
                  <TableCell>{verb.v3Pronunciation}</TableCell>
                  <TableCell>{verb.hindiMeaning}</TableCell>
                  <TableCell>
                    <Chip size="small" label={verb.category} color={verb.category === 'Regular' ? 'primary' : 'secondary'} />
                  </TableCell>
                </TableRow>
              ))}
              {pageVerbs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center">No verbs match your search.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {isMobile && pageVerbs.length === 0 && (
        <Paper sx={{ p: 3, mt: 2, textAlign: 'center' }}>No verbs match your search.</Paper>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Pagination
          count={pageCount}
          page={page}
          onChange={(_, value) => setPage(value)}
          color="primary"
          shape="rounded"
        />
      </Box>
    </Box>
  );
}
