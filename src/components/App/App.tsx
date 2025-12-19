import { useState } from 'react';
import css from './App.module.css';
import Pagination from '../Pagination/Pagination';
import SearchBox from '../SearchBox/SearchBox';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchNotes, deleteNote, createNote, type CreateNoteInput } from '../../services/noteService';
import { useDebouncedCallback } from 'use-debounce';
import Loading from '../Loading/Loading';
import Error from '../Error/Error';

export default function App() {
  const [page, setPage] = useState(1);
  const [perPage] = useState(12);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', page, perPage, search],
    queryFn: () => fetchNotes(page, perPage, search),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
  });

  const handleDelete = (id: string) => deleteMutation.mutate(id);

  const createMutation = useMutation({
    mutationFn: (data: CreateNoteInput) => createNote(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setShowModal(false);
    },
  });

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
            page={page}
            perPage={perPage}
            totalItems={data.totalPages * perPage}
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
        <Modal
          onClose={() => setShowModal(false)}
          onCreate={(values: CreateNoteInput) => createMutation.mutate(values)}
          isCreating={createMutation.isPending}
        >
      </Modal>
      )}
    </div>
  );
}
