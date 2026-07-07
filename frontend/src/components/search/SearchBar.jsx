import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Box,
  InputBase,
  CircularProgress,
  IconButton,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

import { globalSearch } from "../../api/searchApi";
import SearchResults from "./SearchResults";

function SearchBar() {

  const [query, setQuery] = useState("");

  const [results, setResults] = useState({
    projects: [],
    tasks: [],
    users: [],
  });

  const [loading, setLoading] =
    useState(false);

  const [open, setOpen] =
    useState(false);

  const wrapperRef = useRef(null);

  useEffect(() => {

    const handleOutside = (e) => {

      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target)
      ) {

        setOpen(false);

      }

    };

    document.addEventListener(
      "mousedown",
      handleOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutside
      );

  }, []);

  useEffect(() => {

    if (!query.trim()) {

      setResults({
        projects: [],
        tasks: [],
        users: [],
      });

      return;

    }

    const timer = setTimeout(() => {

      search();

    }, 500);

    return () => clearTimeout(timer);

  }, [query]);

  const search = async () => {

    try {

      setLoading(true);

      const data =
        await globalSearch(query);

      setResults(data);

      setOpen(true);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box
      ref={wrapperRef}
      sx={{
        position: "relative",
        width: 380,
      }}
    >

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          bgcolor: "#1f2937",
          borderRadius: 3,
          px: 2,
          py: .5,
        }}
      >

        <SearchIcon />

        <InputBase

          placeholder="Search..."

          value={query}

          onChange={(e) =>
            setQuery(e.target.value)
          }

         sx={{
  ml: 2,
  flex: 1,
  color: "text.primary",

  "& input::placeholder": {
    color: "text.secondary",
    opacity: 1,
  },
}}

        />

        {loading ? (

          <CircularProgress
            size={18}
          />

        ) : (

          query && (

            <IconButton

              size="small"

              onClick={() => {

                setQuery("");

                setOpen(false);

              }}

            >

              <CloseIcon
                sx={{
                  color: "#fff",
                }}
              />

            </IconButton>

          )

        )}

      </Box>

      {open && (

        <SearchResults

          results={results}

          onClose={() =>
            setOpen(false)
          }

        />

      )}

    </Box>

  );

}

export default SearchBar;