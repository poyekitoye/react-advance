type CardProps = {
    name: string
    desc?: string
    image?: string
}

function Card(props:CardProps) {
    return (
        <div>
            <span>{ props.name }</span>
        </div>
    )
}

export { Card }