<section class="study-note">
<h1>PyPi</h1>
<p>It is always a good idea to know how to put your code to PyPi so that people can download it from pip. Here is the step-by-step guide to the process:</p>
<h2>Step-by-Step</h2>
<p>Structure: Ensure your package has a proper structure. A basic structure might look like this:</p>
<ol class="step-list"><li>
<strong>Structure</strong>
<pre><code class="language-plaintext">Package name/
├── Your package/
│   ├── __init__.py
│   └── module.py
├── setup.py
├── README.md
├── LICENSE
└── MANIFEST.in</code></pre>
</li><li>
<strong><code>setup.py</code></strong>
<pre><code class="language-python">from setuptools import setup, find_packages

setup(
    name='your_package_name',
    version='0.1',
    packages=find_packages(),
    description='A simple example package',
    long_description=open('README.md').read(),
    long_description_content_type='text/markdown',
    author='Your Name',
    author_email='your.email@example.com',
    url='https://github.com/yourusername/your_package_name',
    install_requires=[
        # List your package dependencies here
    ],
)</code></pre>
</li><li>
Create Accounts on PyPI and TestPyPI
</li><li>
Build your own package
<pre><code class="language-bash">pip install setuptools wheel
python setup.py sdist bdist_wheel</code></pre>
<p>Generate the distribution file in the <code>dist</code> directory.</p>
</li><li>
Test the Package
<pre><code class="language-bash">pip install twine
twine upload --repository-url https://test.pypi.org/legacy dist/*
pip install --index-url https://test.pypi.org/simple/ your-package-name</code></pre>
<p>Upload to TestPyPI (<a href="https://test.pypi.org/legacy">https://test.pypi.org/legacy</a>), then install the package from TestPyPI to ensure it works.</p>
</li><li>
Upload Your package to PyPI
<pre><code class="language-bash">twine upload dist/*</code></pre>
</li><li>
Install Your package
<pre><code class="language-bash">pip install your-package-name</code></pre>
</li></ol>
<p>​</p>
<p><a href="#notes/pypi/pypi/pypi-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/docker-git/docker-git/docker-git.md">← Docker and Git</a></nav>
</section>
