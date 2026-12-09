import { useParams } from "react-router";

function PresentationDetailPage() {
    const { id } = useParams();
    return <h2>Presentation {id}</h2>;
}

export default PresentationDetailPage;