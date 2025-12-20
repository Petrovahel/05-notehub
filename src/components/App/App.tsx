import { useState } from 'react';
import css from './App.module.css';
import Pagination from '../Pagination/Pagination';
import SearchBox from '../SearchBox/SearchBox';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { fetchNotes, deleteNote} from '../../services/noteService';
import { useDebouncedCallback } from 'use-debounce';
import Loading from '../Loading/Loading';
import Error from '../Error/Error';
import NoteForm from '../NoteForm/NoteForm';

export default function App() {
  const [page, setPage] = useState(1);
  const [perPage] = useState(12);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', page, perPage, search],
    queryFn: () => fetchNotes(page, perPage, search),
    placeholderData: keepPreviousData,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
  });

  const handleDelete = (id: string) => deleteMutation.mutate(id);


  const debouncedSearch = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, 300);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={debouncedSearch} />

        {data && data.totalPages > 1 && (
          <Pagination
            totalPages={data.totalPages}
            currentPage={page}
            onPageChange={setPage}
          />
        )}


       <button className={css.button} onClick={() => setShowModal(true)}>
         Create note +
       </button>
      </header>

      {isLoading && <Loading />}
      {isError && <Error message="Error fetching notes." />}
      {data && data.notes.length === 0 && <p>No notes found.</p>}
      {data && data.notes.length > 0 && <NoteList notes={data.notes} onDelete={handleDelete} />}

      {showModal && (
       <Modal onClose={() => setShowModal(false)}>
         <NoteForm onClose={() => setShowModal(false)} />
       </Modal>
    )}
    </div>
  );
}
