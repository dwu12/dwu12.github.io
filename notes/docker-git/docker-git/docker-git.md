<section class="study-note">
<h1>Docker and Git</h1>
<h2>Git Cheat Sheet</h2>
<ul><li>
Check out the <a href="https://github.com/Pierian-Data">link</a> for Original Source
</li></ul>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Command</strong></p></td><td colspan="1" rowspan="1"><p><strong>Explanation</strong></p></td><td colspan="1" rowspan="1"><p><strong>Common arguments</strong></p></td><td colspan="1" rowspan="1"><p><strong>Example</strong></p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-clone">git clone</a></p></td><td colspan="1" rowspan="1"><p>Clone a remote repository given the URL</p></td><td colspan="1" rowspan="1"><p>99% of the time you will pass the repository URL as the only argument to git clone.</p></td><td colspan="1" rowspan="1"><p>git clone https://github.com/Pierian-Data/Git-and-GitHub-Zero-to-Hero.git</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-add">git add</a></p></td><td colspan="1" rowspan="1"><p>Stage files / add files to the index for subsequent committing</p></td><td colspan="1" rowspan="1"><p><em>git add -A</em> : Stage all files</p>
<p><em>git add -u</em> : Stage all tracked files (i.e files which have been added before after they were altered)</p>
<p><em>git add /path/to/file</em> : Stage the file identified by its path</p></td><td colspan="1" rowspan="1"><p>git add ReadMe.md</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-status">git status</a></p></td><td colspan="1" rowspan="1"><p>Lists all added, changed and newly created files.</p></td><td colspan="1" rowspan="1"><p>Typically no arguments necessary. You can use <em>git status -s</em> to get a shorter version</p></td><td colspan="1" rowspan="1"><p>git status</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-reset">git reset</a></p></td><td colspan="1" rowspan="1"><p>Undo changes / unstage files /</p>
<p>go back to commit</p></td><td colspan="1" rowspan="1"><p><em>git reset</em> without any arguments unstages all added files but preserves all changes.</p>
<p><em> </em></p>
<p><em>git reset –hard</em> unstages all added files and deletes all changes you made since the last commit. CAUTION!</p>
<p><em> </em></p>
<p><em>git reset /path/to/file</em> to unstage a single file</p>
<p><em>git reset –hard commitId </em>to jump back to the commit with <em>commitId</em></p></td><td colspan="1" rowspan="1"><p>git reset</p>
<p>git reset test.txt</p>
<p>git reset –hard 5b331f3</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-restore">git restore</a></p></td><td colspan="1" rowspan="1"><p>Unstage specific files / undo specific changes</p></td><td colspan="1" rowspan="1"><p><em>git restore –staged</em> to unstage added files</p>
<p><em> </em></p>
<p><em>git restore /path/to/file</em> to undo changes since last commit. Only possible when unstaged.</p>
<p><a href="https://stackoverflow.com/questions/58003030/what-is-the-git-restore-command-and-what-is-the-difference-between-git-restor">Difference between reset and restore</a></p></td><td colspan="1" rowspan="1"><p>git restore test.txt</p>
<p>git restore –staged test.txt</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-log">git log</a></p></td><td colspan="1" rowspan="1"><p>Show commit history</p></td><td colspan="1" rowspan="1"><p><em>Pass no arguments to get the full log of the corresponding branch or use filtering arguments such as –after, –author or -n</em></p>
<p><em>More information on formatting and filtering can be found</em><a href="https://www.atlassian.com/git/tutorials/git-log"><em> </em></a><a href="https://www.atlassian.com/git/tutorials/git-log"><em>here</em></a></p></td><td colspan="1" rowspan="1"><p>git log –after=“2022-1-1”</p>
<p>git log –after=&quot;yesterday&quot;</p>
<p>git log -n 10</p>
<p>git log –author=“Jose”</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-diff">git diff</a></p></td><td colspan="1" rowspan="1"><p>Visualize changes</p></td><td colspan="1" rowspan="1"><p><em>git diff to list all changes since the last commit (unstaged files)</em></p>
<p><em> </em></p>
<p><em>git diff –cached for staged files</em></p>
<p><em> </em></p>
<p><em>git diff /path/to/file for a single file</em></p>
<p><em> </em></p>
<p><em>git diff commitID1 commitID2 to compare between commits</em></p>
<p><em> </em></p>
<p><em>git diff branch1 branch2 to compare between branches</em></p></td><td colspan="1" rowspan="1"><p>git diff –cached test.txt</p>
<p>git diff 4598 3g62 test.txt</p>
<p>git diff main development</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-commit">git commit</a></p></td><td colspan="1" rowspan="1"><p>Commit changes after staging them</p></td><td colspan="1" rowspan="1"><p><em>Typically you only use:</em></p>
<p><em> </em></p>
<p><em>git commit -m “Message”</em></p>
<p><em>An empty message aborts the commit command.</em></p>
<p><em>If -m is not passed, git opens a text editor to write the message</em></p>
<p><em> </em></p>
<p><em>git commit --amend -m “Changed message” to change the commit message of the previous commit</em></p></td><td colspan="1" rowspan="1"><p>git commit -m “Updated ReadMe.md”</p>
<p>git commit --amend -m &quot;your new message&quot;</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-push">git push</a></p></td><td colspan="1" rowspan="1"><p>Push new commits to the remote repository</p></td><td colspan="1" rowspan="1"><p><em>git push to push to the branch you are currently on and the remote repository defined in .git/config</em></p>
<p><em> </em></p>
<p><em>git push repository to push to a different remote repository</em></p>
<p><em> </em></p>
<p><em>git push repository sourceBranch to push the desired branch (i.e not one you are currently on)</em></p>
<p><em> </em></p>
<p><em>git push repository sourceBranch:targetBranch to push to the targetBranch from the sourceBranch</em></p>
<p><em> </em></p>
<p><em>git push –force to force push your current commit ignoring potential conflicts</em></p></td><td colspan="1" rowspan="1"><p>git push</p>
<p>git push origin</p>
<p>git push origin main</p>
<p>git push origin main:test</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-branch">git branch</a></p></td><td colspan="1" rowspan="1"><p>“List, create, or delete branches”</p></td><td colspan="1" rowspan="1"><p><em>git branch to list all branches</em></p>
<p><em> </em></p>
<p><em>git branch name to create a new branch called name</em></p>
<p><em> </em></p>
<p><em>git branch –delete name to delete the branch called name</em></p>
<p><em> </em></p>
<p><em> </em></p></td><td colspan="1" rowspan="1"><p>git branch</p>
<p>git branch development</p>
<p>git branch –delete development</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-switch">git switch</a></p></td><td colspan="1" rowspan="1"><p>Switch to another branch</p></td><td colspan="1" rowspan="1"><p><em>git switch name to switch to the branch name</em></p>
<p><em> </em></p>
<p><em>git switch -c name to create the branch name if it does not exist and switch to it</em></p>
<p><em> </em></p>
<p><em>git switch -d commitId to switch to a previous commit</em></p>
<p><em> </em></p>
<p><em>git switch -m name merges the changes of the current branch into name and switches to name</em></p></td><td colspan="1" rowspan="1"><p>git switch development</p>
<p>git switch -c development2</p>
<p>git switch -d h98uab</p>
<p>git switch -m main</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-checkout">git checkout</a></p></td><td colspan="1" rowspan="1"><p>“Switch branches or restore working tree files”</p></td><td colspan="1" rowspan="1"><p><em>git checkout name to switch to the branch name</em></p>
<p><em> </em></p>
<p><em>git checkout -b name to create the branch name if it does not exist and switch to it</em></p>
<p><em> </em></p>
<p><em>git checkout commitId to switch to a previous commit</em></p>
<p><em> </em></p>
<p><em>git checkout -m name merges the changes of the current branch into name and switches to name</em></p>
<p><em> </em></p>
<p><em>git checkout /path/to/file to undo changes since the last commit (i.e git restore)</em></p>
<p><em> </em></p>
<p><a href="https://stackoverflow.com/questions/57265785/whats-the-difference-between-git-switch-and-git-checkout-branch"><em>Difference switch and checkout</em></a></p></td><td colspan="1" rowspan="1"><p>git checkout development</p>
<p>git checkout -b development2</p>
<p>git checkout  h98uab</p>
<p>git checkout -m main</p>
<p>git checkout test.txt</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-merge">git merge</a></p></td><td colspan="1" rowspan="1"><p>Merge / join two branches</p></td><td colspan="1" rowspan="1"><p><em>Typically done on github, but for the sake of completion:</em></p>
<p><em> </em></p>
<p><em>git merge branch1 branch2 merges branch1 and branch2 on the current branch (i.e a new commit is created)</em></p>
<p><em> </em></p>
<p><em>git merge branch to merge branch into the current branch</em></p>
<p><em> </em></p>
<p><em>git merge -s strategy branch to define the merging strategy</em></p></td><td colspan="1" rowspan="1"><p>git merge devel</p>
<p>git merge devel1 devel2</p>
<p>git merge -s ours devel</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-tag">git tag</a></p></td><td colspan="1" rowspan="1"><p>“Create, list, delete or verify a tag”</p></td><td colspan="1" rowspan="1"><p><em>Can also be done on github</em></p>
<p><em> </em></p>
<p><em>git tag to list all tags</em></p>
<p><em> </em></p>
<p><em>git tag tagname to create a tag called tagname</em></p>
<p><em> </em></p>
<p><em>git tag tagname -a to add an annotated tag with the name tagname (will open editor)</em></p>
<p><em> </em></p>
<p><em>git tag –delete tagname to delete the tag tagname</em></p></td><td colspan="1" rowspan="1"><p>git tag v1.0</p>
<p>git tag v1.0 -a</p>
<p>git tag –delete v1.0</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-fetch">git fetch</a></p></td><td colspan="1" rowspan="1"><p>Fetch changes from the remote repository (does not update head)</p></td><td colspan="1" rowspan="1"><p><em>git fetch to get the new commits from the branch you are currently on and the remote repository defined in .git/config</em></p>
<p><em> </em></p>
<p><em>git fetch repository to update from a different remote repository</em></p>
<p><em> </em></p>
<p><em>git fetch repository sourceBranch to get the desired branch (i.e not one you are currently on)</em></p>
<p><em> </em></p>
<p><em>git fetch repository sourceBranch:targetBranch to get the sourceBranch into the targetBranch</em></p></td><td colspan="1" rowspan="1"><p>git fetch</p>
<p>git fetch origin</p>
<p>git fetch origin main</p>
<p>git fetch origin main:test</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-pull">git pull</a></p></td><td colspan="1" rowspan="1"><p>Update local version with remote version.</p>
<p>git fetch +  git merge</p></td><td colspan="1" rowspan="1"><p><em>git pull to pull from the branch you are currently on and the remote repository defined in .git/config</em></p>
<p><em> </em></p>
<p><em>git pull repository to pull from a different remote repository</em></p>
<p><em> </em></p>
<p><em>git pull repository sourceBranch to pull the desired branch (i.e not one you are currently on)</em></p>
<p><em> </em></p>
<p><em>git pull repository sourceBranch:targetBranch to pull the sourceBranch into the targetBranch</em></p>
<p><em> </em></p></td><td colspan="1" rowspan="1"><p>git pull</p>
<p>git pull origin</p>
<p>git pull origin main</p>
<p>git pull origin main:test</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-rebase">git rebase</a></p></td><td colspan="1" rowspan="1"><p>Rewrite commit history</p></td><td colspan="1" rowspan="1"><p><em>git rebase -i HEAD~n</em></p>
<p><em>to rebase the last n commits in the interactive mode</em></p>
<p><em> </em></p>
<p><em>git rebase main to rebase main on the current branch</em></p>
<p><em> </em></p>
<p><em>git rebase –onto newbase oldbase</em></p>
<p><em>for more advanced rebasing with specific branches</em></p>
<p><em> </em></p>
<p><em>More in depth guide</em><a href="https://git-scm.com/book/en/v2/Git-Branching-Rebasing"><em> </em></a><a href="https://git-scm.com/book/en/v2/Git-Branching-Rebasing"><em>here</em></a><em>,</em><a href="https://www.atlassian.com/git/tutorials/rewriting-history/git-rebase"><em> </em></a><a href="https://www.atlassian.com/git/tutorials/rewriting-history/git-rebase"><em>here</em></a></p>
<p><em>Caution: Do not rebase after pushing!</em></p></td><td colspan="1" rowspan="1"><p>git rebase -i HEAD~5</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-revert">git revert</a></p></td><td colspan="1" rowspan="1"><p>Revert existing commits and create new commit with these changes</p></td><td colspan="1" rowspan="1"><p><em>git revert commitId creates a new commit containing the state of commitId.</em></p>
<p><em>The editor will be opened to enter the commit message</em></p>
<p><em> </em></p>
<p><a href="https://stackoverflow.com/questions/8358035/whats-the-difference-between-git-revert-checkout-and-reset"><em>Difference revert reset</em></a></p></td><td colspan="1" rowspan="1"><p>git revert 2fc0df</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-stash">git stash</a></p></td><td colspan="1" rowspan="1"><p>Stash changes for later use</p></td><td colspan="1" rowspan="1"><p><em>git stash to add a new stash entry with the current modifications and reset your state to the current HEAD</em></p>
<p><em> </em></p>
<p><em>git stash list to get all stash entries</em></p>
<p><em> </em></p>
<p><em>git stash show to visualize the changes (diff)</em></p>
<p><em> </em></p>
<p><em>git stash pop to pop the first element of git stash list</em></p>
<p><em> </em></p>
<p><em>git stash pop stash@{i} to get the ith element of the stack</em></p>
<p><em> </em></p>
<p><em>git stash apply works similar to git stash pop but does not remove the stash from the list</em></p>
<p><em> </em></p>
<p><a href="https://www.atlassian.com/git/tutorials/saving-changes/git-stash"><em>More examples</em></a></p></td><td colspan="1" rowspan="1"><p>git stash</p>
<p>git stash list</p>
<p>git stash show</p>
<p>git stash pop</p>
<p>git stash pop stash@{2}</p></td></tr><tr><td colspan="1" rowspan="1"><p><a href="https://git-scm.com/docs/git-clean">git clean</a></p></td><td colspan="1" rowspan="1"><p>Delete all files not tracked by git</p></td><td colspan="1" rowspan="1"><p><em>git clean to recursively remove all files not tracked</em></p>
<p><em> </em></p>
<p><em>git clean -n to list the files which would be deleted</em></p>
<p><em> </em></p>
<p><em>git clean -x to also delete files ignored via .gitignore</em></p>
<p><em> </em></p>
<p><em>git clean -X to only delete ignored files</em></p></td><td colspan="1" rowspan="1"><p>git clean</p>
<p>git clean -n</p>
<p>git clean -x</p></td></tr></table></div>
<h2>Docker Cheat Sheet</h2>
<p>Installation: <a href="https://docs.docker.com/desktop/">Docker Desktop </a></p>
<p><a href="https://github.com/docker/awesome-compose">Example Projects </a></p>
<p><a href="https://docs.docker.com/">Official Document</a></p>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Command</strong></p></td><td colspan="1" rowspan="1"><p><strong>Explanation </strong></p></td></tr><tr><td colspan="1" rowspan="1"><p>docker -d</p></td><td colspan="1" rowspan="1"><p>Start the docker daemon</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker --help</p></td><td colspan="1" rowspan="1"><p>Get help with Docker</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker info</p></td><td colspan="1" rowspan="1"><p>Display system-wide information</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker build -t &lt;image_name&gt;</p>
<p>docker buildx build -t &lt;image_name&gt;:tag .</p></td><td colspan="1" rowspan="1"><p>Build a docker image from a Dockerfile</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker images</p></td><td colspan="1" rowspan="1"><p>List local images</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker rmi [-f] &lt;image_ID&gt;</p></td><td colspan="1" rowspan="1"><p>Delete an Image</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker image prune</p></td><td colspan="1" rowspan="1"><p>Remove all unused images</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker login -u &lt;username&gt;</p>
<p>docker login &lt;registry_location&gt; -u &lt;username&gt; - p &lt;password&gt;</p></td><td colspan="1" rowspan="1"><p>Login to docker</p>
<p>Login to registry with username and password</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker push &lt;username&gt;/&lt;image_name&gt;</p>
<p>docker push &lt;registry_location&gt;/&lt;image_name&gt;:&lt;tag&gt;</p></td><td colspan="1" rowspan="1"><p>Publish an image to Docker Hub</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker search &lt;image_name&gt;</p></td><td colspan="1" rowspan="1"><p>Docker search an image</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker pull &lt;image_name&gt;</p></td><td colspan="1" rowspan="1"><p>Docker pull an image from a Docker Hub</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker run –name &lt;container_name&gt;&lt;image_name&gt;</p>
<p>docker run -it –mount type=bind,source=&lt;source path&gt;,target=&lt;target_path&gt; &lt;container_name&gt;&lt;image_name&gt;&lt;tag&gt;</p></td><td colspan="1" rowspan="1"><p>Docker run a container from an image</p>
<p>Docker run a container form an image with local bind information</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker run -p &lt;host_port&gt;:&lt;container_port&gt; &lt;image_name&gt;</p></td><td colspan="1" rowspan="1"><p>Run a container with publish a container’s port(s) to the host</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker run -d &lt;image_name&gt;</p></td><td colspan="1" rowspan="1"><p>Run a container in the background</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker start|stop &lt;container_name/id&gt;</p></td><td colspan="1" rowspan="1"><p>Docker start and stop a container</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker rm &lt;container_name&gt;</p></td><td colspan="1" rowspan="1"><p>Remove a stopped container</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker exec -it &lt;container_name&gt; sh</p></td><td colspan="1" rowspan="1"><p>Open a shell inside a running container</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker logs -f &lt;container_name&gt;</p></td><td colspan="1" rowspan="1"><p>Fetch and floor the logs of a container</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker inspect &lt;container_name / id&gt;</p></td><td colspan="1" rowspan="1"><p>Docker inspect &lt;container_name or id&gt;</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker ps</p></td><td colspan="1" rowspan="1"><p>List currently running containers</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker ps –all</p></td><td colspan="1" rowspan="1"><p>List all docker containers (running and stopped)</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker container status</p></td><td colspan="1" rowspan="1"><p>View resource usage status</p></td></tr><tr><td colspan="1" rowspan="1"><p>Docker tag &lt;image&gt; &lt;registry_image&gt;</p></td><td colspan="1" rowspan="1"><p>Tag your image to the registry</p></td></tr><tr><td colspan="1" rowspan="1"><p>docker system prune -a</p></td><td colspan="1" rowspan="1"><p>Remove unused Docker images, containers, and volumes</p></td></tr></table></div>
<h2>Dockerfile Example</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/114.png" width="800" height="339" alt="Dockerfile Example · Figure 114"></p>
<nav class="study-links"><a href="#notes/linux-shell/linux-shell/linux-shell.md">← Linux and Shell</a><a href="#notes/pypi/pypi/pypi.md">PyPi →</a></nav>
</section>
