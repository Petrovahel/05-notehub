import ReactPaginate from "react-paginate";
import css from './Pagination.module.css';

interface PaginationProps {
  page: number;
  perPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export default function ReactPagination({ page, perPage, totalItems, onPageChange }: PaginationProps) {
  const pageCount = Math.ceil(totalItems / perPage);

  if (pageCount <= 1) return null; 

  return (
    <ReactPaginate
      pageCount={pageCount}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      forcePage={page - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
