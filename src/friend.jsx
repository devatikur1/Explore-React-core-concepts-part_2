export default function Friend({friend}) {
    const {name, email, website} = friend;
    
    return (
        <div className='childBox'>
            <h4 style={{ marginBottom: '0.5rem' }}>Name : {name}</h4>
            <p className='lowercase'>Email: {email}</p>
            <a className='capitalize' href={`https://www.${website}`} target="_blank" rel="noreferrer">{website.split('.')[0]}</a>
        </div>
    )
}