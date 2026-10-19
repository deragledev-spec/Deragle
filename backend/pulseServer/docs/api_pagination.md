========= [pulse server] =========

initally sends batch 1 

output in the form of  {
  articles : [...],
  batch : 1
}

then frontend reads batch = 1 and stores value
in the form of 
  - {entity.name : batch}
  
then at the time of second call it simply add 1 to the batch 

batch = batch + 1

then call like this
  loadMoreArticles(entity.name,batch)
  and api function adds one more query parameter named batch=batch instead of only id=id
  
  
then backend reads batch number and entity name 

[Note : batch 1 means latest 20 artcicles for a particular entity , that means batch 2 include new articles + old articles (that was not served in batch 1)]

NOW LOGIC 
  if logic is next 20 next 20 ...{
    then simple logic 
      limit = 20
      skip = [batch-1] * limit
      
      Now for first run {
         skip = 1-1 * 20 (0)
        }
      Now for second run {
         skip = 2-1 * 20 (20)
        }
      Now for third run {
         skip = 3-1 * 20 (40)
        }

But we want latest articles also 
======== [This approach wont work so we will do api pagination] =======






========{Now in this pagination}==========

backend server created 2 cursors 
  - starting cursor = which we made from created_at field of the ist request articles[0]th obj field 
  - last_cursor = which we made from created_at field of the last request articles[19]th field so that we know the last cursor position and in second request starting from that last request 

{
  But here is the catch what if new articles length were greater then articles sending limit 
  in this case :
    first we check the articles newer then starting_cursor time :
    if new articles length greater then sending limit :
      then we simply update the starting_cursor and send onyly articles + new strating_cursor 
      then in frontend we must update starting_curosor and in next iterration we will give new values 
    [Note : if new articles length less than limti then it simply update string_cursor  get all the new articles and start getting articls from last curosro till the limit]
}