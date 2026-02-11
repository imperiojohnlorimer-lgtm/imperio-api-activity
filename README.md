 Markdown
 # RESTful API Activity - [John Lorimer Imperio]
o "Why did I choose to Embed the [Review/Tag/Log]?"
I chose to embed reviews inside the Dish model because reviews are tightly coupled with the dish itself. A review has no meaning outside the context of the dish it belongs to, so embedding makes retrieval simple and efficient.

o "Why did I choose to Reference the [Chef/User/Guest]?"
I chose to reference chefs because a single chef can prepare multiple dishes. Referencing prevents duplication of chef information across many dish documents, keeps data consistent when chef details change, and makes the schema more scalable. 
