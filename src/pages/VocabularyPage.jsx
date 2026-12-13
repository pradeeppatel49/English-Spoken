import { useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Chip, FormControl, InputAdornment, InputLabel,
  MenuItem, Pagination, Paper, Select, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography, useMediaQuery
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { vocabulary } from '../data/vocabularyData';

const pageSizeOptions = [20, 50, 100];
const categories = [...new Set(vocabulary.map((entry) => entry.category))];

export default function VocabularyPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(1);
  const isMobile = useMediaQuery('(max-width: 900px)');

  const filteredVocabulary = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return vocabulary.filter((entry) => {
      const matchesCategory = category === 'All Categories' || entry.category === category;
      const matchesSearch = !query
        || entry.word.toLocaleLowerCase().includes(query)
        || entry.hindiMeaning.includes(search.trim());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const pageCount = Math.max(1, Math.ceil(filteredVocabulary.length / pageSize));
  const pageEntries = filteredVocabulary.slice((page - 1) * pageSize, page * pageSize);
  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };
  const updateCategory = (value) => {
    setCategory(value);
    setPage(1);
  };
  const updatePageSize = (value) => {
    setPageSize(value);
    setPage(1);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, maxWidth: 1500, mx: 'auto' }}>
      <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, mb: 1 }}>
        English Vocabulary
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Learn 1,000 useful English words with simple Hindi meanings across 20 categories.
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
        <TextField
          label="Search vocabulary"
          placeholder="Search English words or Hindi meanings"
          value={search}
          onChange={(event) => updateSearch(event.target.value)}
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
        <FormControl sx={{ minWidth: { xs: '100%', sm: 220 } }}>
          <InputLabel id="vocabulary-category-label">Category</InputLabel>
          <Select
            labelId="vocabulary-category-label"
            value={category}
            label="Category"
            onChange={(event) => updateCategory(event.target.value)}
          >
            <MenuItem value="All Categories">All Categories</MenuItem>
            {categories.map((option) => (
              <MenuItem key={option} value={option}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: { xs: '100%', sm: 150 } }}>
          <InputLabel id="vocabulary-page-size-label">Per page</InputLabel>
          <Select
            labelId="vocabulary-page-size-label"
            value={pageSize}
            label="Per page"
            onChange={(event) => updatePageSize(event.target.value)}
          >
            {pageSizeOptions.map((option) => (
              <MenuItem key={option} value={option}>{option} words</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1.5 }}>
        <Typography color="text.secondary">
          Showing {filteredVocabulary.length ? (page - 1) * pageSize + 1 : 0}–
          {Math.min(page * pageSize, filteredVocabulary.length)} of {filteredVocabulary.length} words
        </Typography>
        <Chip label={`${categories.length} categories`} />
      </Box>

      {isMobile ? (
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {pageEntries.map((entry) => (
            <Card key={entry.id}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                  <Typography variant="h6" fontWeight={800}>
                    {entry.id}. {entry.word}
                  </Typography>
                  <Chip size="small" label={entry.category} />
                </Box>
                <Typography color="text.secondary">
                  <b>Hindi Meaning:</b> {entry.hindiMeaning}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
          <Table size="small" aria-label="English vocabulary and Hindi meanings" sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <TableCell>No.</TableCell>
                <TableCell>English Word</TableCell>
                <TableCell>Hindi Meaning</TableCell>
                <TableCell>Category</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pageEntries.map((entry) => (
                <TableRow key={entry.id} hover>
                  <TableCell>{entry.id}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{entry.word}</TableCell>
                  <TableCell>{entry.hindiMeaning}</TableCell>
                  <TableCell><Chip size="small" label={entry.category} /></TableCell>
                </TableRow>
              ))}
              {pageEntries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">No words match your search.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {isMobile && pageEntries.length === 0 && (
        <Paper sx={{ p: 3, mt: 2, textAlign: 'center' }}>No words match your search.</Paper>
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
