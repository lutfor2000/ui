import { Input } from "../ui";

const SearchBar = ({serchText}) => {
    return (
       <Input value={serchText} placeholder="work search" readOnly />
    );
};

export default SearchBar;