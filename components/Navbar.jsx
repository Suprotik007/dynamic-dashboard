import React from 'react';

const Navbar = () => {
    return (
        <div >
            <header className="p-4 dark:bg-gray-100 dark:text-gray-800">
	
		 <div className="flex items-center justify-between">
            <h2 className="font-extrabold md:text-2xl  ">
              America <span className="text-orange-500">To BD</span>
            </h2>
         
         <div className="relative sm:w-1/2 ">
				<span className="absolute inset-y-0 left- flex items-center pl-2">
					<button type="submit" title="Search" className="p-1 focus:outline-none focus:ring">
						<svg fill="" viewBox="0 0 512 512" className="w-4 h-4 dark:text-gray-800">
							<path d="M479.6,399.716l-81.084-81.084-62.368-25.767A175.014,175.014,0,0,0,368,192c0-97.047-78.953-176-176-176S16,94.953,16,192,94.953,368,192,368a175.034,175.034,0,0,0,101.619-32.377l25.7,62.2L400.4,478.911a56,56,0,1,0,79.2-79.195ZM48,192c0-79.4,64.6-144,144-144s144,64.6,144,144S271.4,336,192,336,48,271.4,48,192ZM456.971,456.284a24.028,24.028,0,0,1-33.942,0l-76.572-76.572-23.894-57.835L380.4,345.771l76.573,76.572A24.028,24.028,0,0,1,456.971,456.284Z"></path>
						</svg>
					</button>
				</span>
				<input type="search" name="Search" placeholder="Search..." className="w-32  py-2 pl-10 text-sm rounded-md sm:w-auto focus:outline-none dark:bg-gray-300 border-1 border-gray-500 dark:text-gray-800 focus:dark:bg-gray-300" />
			</div>
		
		<div className="md:flex md:flex-row items-center hidden  md:space-x-2    
      px-2 py-2  font-semibold rounded dark:bg-orange-500 dark:text-gray-50">
  
  <img
    src="/me.jpg"
    alt="User Avatar"
    className="w-7 h-7 rounded-full object-cover"
  />
  <p>

    User name
  </p>
</div>
<img
    src="/me.jpg"
    alt="User Avatar"
    className="w-10 h-10 block md:hidden rounded-full object-cover"
  />

	</div>
</header>
        </div>
    );
};

export default Navbar;