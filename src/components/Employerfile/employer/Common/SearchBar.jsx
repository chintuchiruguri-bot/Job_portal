// ================================================================
// SEARCH BAR COMPONENT
// Employer Dashboard - Advanced Search
// Features: Autocomplete, Filters, History, Suggestions, Voice search
// ================================================================

import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Chip,
  Divider,
  CircularProgress,
  Fade,
  Popper,
  ClickAwayListener,
  alpha,
  Stack,
  Avatar,
  Badge,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  Close as CloseIcon,
  History as HistoryIcon,
  TrendingUp as TrendingIcon,
  FilterList as FilterIcon,
  Mic as MicIcon,
  ArrowForward as ArrowForwardIcon,
  Work as JobIcon,
  People as PeopleIcon,
  Business as CompanyIcon,
  Category as CategoryIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';

// ============================================
// STYLED COMPONENTS
// ============================================

const SearchContainer = styled(Box)(({ theme, variant }) => ({
  position: 'relative',
  borderRadius: variant === 'rounded' ? 50 : 12,
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.08),
  },
  transition: 'all 0.3s',
  ...(variant === 'outlined' && {
    backgroundColor: 'transparent',
    border: `2px solid ${alpha(theme.palette.common.black, 0.1)}`,
    '&:hover': {
      borderColor: theme.palette.primary.main,
      backgroundColor: 'transparent',
    },
  }),
}));

const SearchInput = styled(TextField)(({ theme }) => ({
  width: '100%',
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      border: 'none',
    },
  },
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.5, 1),
    fontSize: '0.95rem',
  },
}));

const SuggestionsPopper = styled(Popper)(({ theme }) => ({
  zIndex: theme.zIndex.modal + 1,
  width: '100%',
  maxWidth: 600,
}));

const SuggestionsPaper = styled(Paper)(({ theme }) => ({
  marginTop: theme.spacing(1),
  borderRadius: 12,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  maxHeight: 500,
  overflowY: 'auto',
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
  },
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  borderRadius: 8,
  fontWeight: 600,
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================

const SearchBar = ({
  placeholder = 'Search jobs, candidates, companies...',
  onSearch,
  onChange,
  variant = 'filled', // filled, outlined, rounded
  showFilters = true,
  showHistory = true,
  showSuggestions = true,
  showVoiceSearch = false,
  autoFocus = false,
  fullWidth = true,
  size = 'medium', // small, medium, large
  categories = [],
  recentSearches = [],
  suggestions = [],
  loading = false,
  debounceDelay = 300,
  maxSuggestions = 8,
  minSearchLength = 2,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [showSuggestionsDropdown, setShowSuggestionsDropdown] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [localRecentSearches, setLocalRecentSearches] = useState([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [isListening, setIsListening] = useState(false);

  const searchRef = useRef(null);
  const debounceTimeout = useRef(null);

  // Default categories
  const defaultCategories = [
    { label: 'Jobs', icon: <JobIcon fontSize="small" />, value: 'jobs' },
    { label: 'Candidates', icon: <PeopleIcon fontSize="small" />, value: 'candidates' },
    { label: 'Companies', icon: <CompanyIcon fontSize="small" />, value: 'companies' },
  ];

  const searchCategories = categories.length > 0 ? categories : defaultCategories;

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setLocalRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  const saveRecentSearch = (query) => {
    if (!query || query.trim().length < minSearchLength) return;

    const updated = [
      query,
      ...localRecentSearches.filter((s) => s !== query),
    ].slice(0, 10);

    setLocalRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);

    if (onChange) {
      onChange(value);
    }

    // Debounce suggestions
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      if (value.trim().length >= minSearchLength && showSuggestions) {
        filterSuggestions(value);
        setShowSuggestionsDropdown(true);
      } else {
        setShowSuggestionsDropdown(false);
      }
    }, debounceDelay);
  };

  // Filter suggestions based on search value
  const filterSuggestions = (value) => {
    const filtered = suggestions.filter((suggestion) =>
      suggestion.title?.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredSuggestions(filtered.slice(0, maxSuggestions));
  };

  // Handle search submit
  const handleSearch = (value = searchValue) => {
    if (!value || value.trim().length < minSearchLength) return;

    const searchQuery = value.trim();
    saveRecentSearch(searchQuery);

    if (onSearch) {
      onSearch(searchQuery, selectedCategory);
    }

    setShowSuggestionsDropdown(false);
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
    if (e.key === 'Escape') {
      setShowSuggestionsDropdown(false);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchValue(suggestion.title);
    handleSearch(suggestion.title);
  };

  // Handle recent search click
  const handleRecentClick = (query) => {
    setSearchValue(query);
    handleSearch(query);
  };

  // Clear search
  const handleClear = () => {
    setSearchValue('');
    setShowSuggestionsDropdown(false);
    if (onChange) {
      onChange('');
    }
  };

  // Clear all history
  const handleClearHistory = () => {
    setLocalRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  // Handle focus
  const handleFocus = (e) => {
    setAnchorEl(e.currentTarget);
    if (searchValue.length >= minSearchLength) {
      setShowSuggestionsDropdown(true);
    } else if (showHistory && localRecentSearches.length > 0) {
      setShowSuggestionsDropdown(true);
    }
  };

  // Handle click away
  const handleClickAway = () => {
    setShowSuggestionsDropdown(false);
  };

  // Voice search (Web Speech API)
  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser');
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchValue(transcript);
      handleSearch(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Get size styles
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { height: 40 };
      case 'large':
        return { height: 56 };
      case 'medium':
      default:
        return { height: 48 };
    }
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box sx={{ width: fullWidth ? '100%' : 'auto' }} ref={searchRef}>
        <SearchContainer variant={variant} sx={getSizeStyles()}>
          <SearchInput
            placeholder={placeholder}
            value={searchValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            onFocus={handleFocus}
            autoFocus={autoFocus}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {loading ? (
                    <CircularProgress size={20} />
                  ) : (
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  )}
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Stack direction="row" spacing={0.5}>
                    {showVoiceSearch && (
                      <Tooltip title="Voice Search" arrow>
                        <IconButton
                          size="small"
                          onClick={handleVoiceSearch}
                          color={isListening ? 'primary' : 'default'}
                        >
                          <Badge
                            variant="dot"
                            color="error"
                            invisible={!isListening}
                          >
                            <MicIcon fontSize="small" />
                          </Badge>
                        </IconButton>
                      </Tooltip>
                    )}

                    {showFilters && (
                      <Tooltip title="Filters" arrow>
                        <IconButton size="small">
                          <FilterIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}

                    {searchValue && (
                      <IconButton size="small" onClick={handleClear}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {searchValue && (
                      <IconButton
                        size="small"
                        onClick={() => handleSearch()}
                        color="primary"
                      >
                        <ArrowForwardIcon fontSize="small" />
                      </IconButton>
                    )}
                  </Stack>
                </InputAdornment>
              ),
            }}
            {...props}
          />
        </SearchContainer>

        {/* Suggestions Dropdown */}
        <SuggestionsPopper
          open={showSuggestionsDropdown}
          anchorEl={anchorEl}
          placement="bottom-start"
          transition
        >
          {({ TransitionProps }) => (
            <Fade {...TransitionProps} timeout={200}>
              <SuggestionsPaper>
                {/* Categories */}
                {searchCategories.length > 0 && (
                  <Box sx={{ p: 2, pb: 1 }}>
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 700, color: 'text.secondary', mb: 1, display: 'block' }}
                    >
                      Search in:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <CategoryChip
                        label="All"
                        size="small"
                        variant={selectedCategory === null ? 'filled' : 'outlined'}
                        onClick={() => setSelectedCategory(null)}
                      />
                      {searchCategories.map((category) => (
                        <CategoryChip
                          key={category.value}
                          icon={category.icon}
                          label={category.label}
                          size="small"
                          variant={selectedCategory === category.value ? 'filled' : 'outlined'}
                          onClick={() => setSelectedCategory(category.value)}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}

                <Divider />

                {/* Recent Searches */}
                {showHistory && localRecentSearches.length > 0 && !searchValue && (
                  <>
                    <Box sx={{ p: 2, pb: 1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                          Recent Searches
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'primary.main',
                            cursor: 'pointer',
                            fontWeight: 600,
                            '&:hover': { textDecoration: 'underline' },
                          }}
                          onClick={handleClearHistory}
                        >
                          Clear All
                        </Typography>
                      </Stack>
                    </Box>
                    <List sx={{ py: 0 }}>
                      {localRecentSearches.slice(0, 5).map((query, index) => (
                        <StyledListItem key={index} onClick={() => handleRecentClick(query)}>
                          <ListItemIcon>
                            <HistoryIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={query} />
                        </StyledListItem>
                      ))}
                    </List>
                    <Divider />
                  </>
                )}

                {/* Filtered Suggestions */}
                {searchValue && filteredSuggestions.length > 0 && (
                  <>
                    <Box sx={{ p: 2, pb: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                        Suggestions
                      </Typography>
                    </Box>
                    <List sx={{ py: 0 }}>
                      {filteredSuggestions.map((suggestion, index) => (
                        <StyledListItem
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          <ListItemIcon>
                            {suggestion.icon || <SearchIcon fontSize="small" />}
                          </ListItemIcon>
                          <ListItemText
                            primary={suggestion.title}
                            secondary={suggestion.subtitle}
                          />
                          {suggestion.count && (
                            <Chip
                              label={suggestion.count}
                              size="small"
                              sx={{ ml: 1 }}
                            />
                          )}
                        </StyledListItem>
                      ))}
                    </List>
                  </>
                )}

                {/* Trending Searches */}
                {!searchValue && suggestions.length > 0 && (
                  <>
                    <Box sx={{ p: 2, pb: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                        <TrendingIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                        Trending Searches
                      </Typography>
                    </Box>
                    <List sx={{ py: 0 }}>
                      {suggestions.slice(0, 5).map((suggestion, index) => (
                        <StyledListItem
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          <ListItemIcon>
                            <TrendingIcon fontSize="small" color="primary" />
                          </ListItemIcon>
                          <ListItemText
                            primary={suggestion.title}
                            secondary={suggestion.subtitle}
                          />
                        </StyledListItem>
                      ))}
                    </List>
                  </>
                )}

                {/* No Results */}
                {searchValue && filteredSuggestions.length === 0 && (
                  <Box sx={{ p: 4, textAlign: 'center' }}>
                    <SearchIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      No suggestions found for "{searchValue}"
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Press Enter to search
                    </Typography>
                  </Box>
                )}
              </SuggestionsPaper>
            </Fade>
          )}
        </SuggestionsPopper>
      </Box>
    </ClickAwayListener>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Simple Search Bar
export const SimpleSearchBar = ({ onSearch, placeholder, ...props }) => {
  return (
    <SearchBar
      placeholder={placeholder || 'Search...'}
      onSearch={onSearch}
      showFilters={false}
      showHistory={false}
      showSuggestions={false}
      {...props}
    />
  );
};

// Job Search Bar
export const JobSearchBar = ({ onSearch, ...props }) => {
  const jobSuggestions = [
    { title: 'Software Engineer', subtitle: '45 open positions', icon: <JobIcon />, count: 45 },
    { title: 'Product Manager', subtitle: '12 open positions', icon: <JobIcon />, count: 12 },
    { title: 'UI/UX Designer', subtitle: '8 open positions', icon: <JobIcon />, count: 8 },
  ];

  return (
    <SearchBar
      placeholder="Search jobs by title, skills, or location..."
      onSearch={onSearch}
      suggestions={jobSuggestions}
      categories={[
        { label: 'Title', icon: <JobIcon fontSize="small" />, value: 'title' },
        { label: 'Skills', icon: <CategoryIcon fontSize="small" />, value: 'skills' },
        { label: 'Location', icon: <LocationIcon fontSize="small" />, value: 'location' },
      ]}
      {...props}
    />
  );
};

// Candidate Search Bar
export const CandidateSearchBar = ({ onSearch, ...props }) => {
  return (
    <SearchBar
      placeholder="Search candidates by name, skills, or experience..."
      onSearch={onSearch}
      categories={[
        { label: 'Name', icon: <PeopleIcon fontSize="small" />, value: 'name' },
        { label: 'Skills', icon: <CategoryIcon fontSize="small" />, value: 'skills' },
        { label: 'Experience', icon: <WorkIcon fontSize="small" />, value: 'experience' },
      ]}
      {...props}
    />
  );
};

export default SearchBar;