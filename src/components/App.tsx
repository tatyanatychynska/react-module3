import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import SearchForm from "./SearchForm";
import ArticleList from "./ArticleList";
import { fetchArticles } from "../services/articleService";

export default function App() {
  const [topic, setTopic] = useState("");

  const {
    data,
    fetchNextPage,
    isFetching,
    isFetchingNextPage,
    isError,
    isLoading,
    isFetched,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["articles", topic],
    queryFn: ({ queryKey, pageParam }) => {
      const [, currentTopic] = queryKey;
      return fetchArticles(currentTopic, pageParam);
    },
    initialPageParam: 0,
    getNextPageParam: (lastResponse) => {
      const nextPage = lastResponse.page + 1;
      return nextPage < lastResponse.nbPages ? nextPage : undefined;
    },
    enabled: topic !== "",
    select: (data) => {
      return {
        ...data,
        articles: data.pages.flatMap((page) => page.hits),
      };
    },
  });

  console.log(data);

  const handleSearch = (newTopic: string) => {
    setTopic(newTopic);
  };

  const articles = data?.articles ?? [];
  const hasArticles = articles.length > 0;
  const showNoResults = isFetched && !isError && !hasArticles;

  return (
    <>
      <SearchForm onSubmit={handleSearch} />

      {isLoading && <p>Loading data, please wait...</p>}
      {isError && <p>Whoops, something went wrong! Please try again!</p>}
      {showNoResults && <p>No articles found</p>}
      {hasArticles && (
        <>
          <ArticleList items={articles} />
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetching || !hasNextPage}
          >
            {" "}
            {isFetchingNextPage
              ? "Loading more..."
              : hasNextPage
                ? "Load more"
                : "Noting more to load"}{" "}
          </button>
        </>
      )}
    </>
  );
}
