import { useParams } from 'react-router-dom';

export default function Index() {
    const { backlogId } = useParams();

    return (
        <div style={{ padding: 20 }}>
            <h1>Backlog: {backlogId}</h1>
            <p>Здесь будет список айтемов бэклога</p>
        </div>
    );
}
