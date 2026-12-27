type PaginationProps = {
    page: number;
    totalPages: number;
    isLoading: boolean;
    onPageChange: (page: number) => void;
}

export function Pagination(props: PaginationProps) {
    return (
      <div className="pagination">
      <button disabled={props.page <= 1 || props.isLoading}
        onClick={() => props.onPageChange(props.page - 1)}
      > Назад</button>
      <p>Страница {props.page} из {props.totalPages}</p>
      <button disabled={props.page >= props.totalPages || props.isLoading}
        onClick={() => props.onPageChange(props.page + 1)}
      > Вперёд </button>
    </div>
  );
}